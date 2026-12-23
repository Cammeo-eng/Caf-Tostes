package com.tostes.caixa;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Caixa TOSTES: o caixa da cafeteria dentro de um app Android.
 * Os arquivos do caixa vêm dentro do app (funciona sem internet).
 * Com internet, o cardápio (menu.js, config.js e os gelados) é buscado no site
 * e guardado no aparelho; sem internet, usa a última versão guardada.
 */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String INICIO = "https://" + HOST + "/assets/www/caixa/index.html";
    private static final String SITE = "https://cammeo-eng.github.io/";
    private static final int ESCOLHER_ARQUIVO = 7;

    private WebView web;
    private WebViewAssetLoader loader;
    private ValueCallback<Uri[]> escolha;

    /* recursos do app que a página usa: copiar texto e salvar o backup */
    private static final String PONTE_JS =
        "(function(){if(window.__tostesApp)return;window.__tostesApp=1;" +
        "try{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:function(t){TostesApp.copiar(String(t));return Promise.resolve()}}})}catch(e){}" +
        "var c=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){var h=this.href||'';" +
        "if(this.download&&h.indexOf('blob:')===0){var n=this.download;fetch(h).then(function(r){return r.text()}).then(function(t){TostesApp.salvarArquivo(n,t)});return}" +
        "return c.apply(this,arguments)};})();";

    @Override
    protected void onCreate(Bundle salvo) {
        super.onCreate(salvo);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100);

        loader = new WebViewAssetLoader.Builder()
            .setDomain(HOST)
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
            .build();

        web.addJavascriptInterface(new Ponte(), "TostesApp");
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new Cromo());

        if (salvo != null) web.restoreState(salvo);
        else web.loadUrl(INICIO);
    }

    private class Cliente extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            String h = u.getHost() == null ? "" : u.getHost();
            String p = u.getPath() == null ? "" : u.getPath();
            if (HOST.equals(h)) {
                // o app não usa service worker: quem guarda os arquivos é o próprio app
                if (p.endsWith("/caixa/sw.js")) return vazio(404);
                if (p.equals("/assets/www/data/menu.js"))
                    return remoto("menu.js", SITE + "Caf-Tostes/data/menu.js", "www/data/menu.js");
                if (p.equals("/assets/www/data/config.js"))
                    return remoto("config.js", SITE + "Caf-Tostes/data/config.js", "www/data/config.js");
                if (p.equals("/assets/www/caixa/data/gelados.js"))
                    return remoto("gelados.js", SITE + "tostesgelados-/bebidas.js", "www/caixa/data/gelados.js");
                return loader.shouldInterceptRequest(u);
            }
            if ("fonts.googleapis.com".equals(h)) return asset("fonts/fonts.css", "text/css");
            if ("fonts.gstatic.com".equals(h)) return vazio(404);
            return null;
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (HOST.equals(r.getUrl().getHost())) return false;
            try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (Exception ignored) { }
            return true;
        }

        @Override
        public void onPageFinished(WebView v, String url) {
            v.evaluateJavascript(PONTE_JS, null);
        }
    }

    private class Cromo extends WebChromeClient {
        @Override
        public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> cb, FileChooserParams params) {
            if (escolha != null) escolha.onReceiveValue(null);
            escolha = cb;
            Intent i = new Intent(Intent.ACTION_GET_CONTENT);
            i.addCategory(Intent.CATEGORY_OPENABLE);
            i.setType("*/*");
            try {
                startActivityForResult(Intent.createChooser(i, "Escolha o backup do caixa"), ESCOLHER_ARQUIVO);
            } catch (ActivityNotFoundException e) {
                escolha = null;
                return false;
            }
            return true;
        }
    }

    @Override
    protected void onActivityResult(int pedido, int resultado, Intent dados) {
        if (pedido == ESCOLHER_ARQUIVO && escolha != null) {
            escolha.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultado, dados));
            escolha = null;
            return;
        }
        super.onActivityResult(pedido, resultado, dados);
    }

    /* cardápio: tenta o site (rápido), guarda a cópia; sem internet usa a última cópia ou a que veio no app */
    private WebResourceResponse remoto(String nome, String url, String assetPadrao) {
        File cache = new File(getFilesDir(), "cardapio-" + nome);
        try {
            HttpURLConnection c = (HttpURLConnection) new URL(url + "?t=" + System.currentTimeMillis()).openConnection();
            c.setConnectTimeout(2500);
            c.setReadTimeout(4000);
            c.setUseCaches(false);
            if (c.getResponseCode() == 200) {
                byte[] b = ler(c.getInputStream());
                if (b.length > 100) {
                    File tmp = new File(getFilesDir(), "cardapio-" + nome + ".tmp");
                    try (OutputStream o = new FileOutputStream(tmp)) { o.write(b); }
                    //noinspection ResultOfMethodCallIgnored
                    tmp.renameTo(cache);
                    return js(b);
                }
            }
        } catch (Exception ignored) { }
        try {
            if (cache.exists()) {
                try (InputStream i = new java.io.FileInputStream(cache)) { return js(ler(i)); }
            }
        } catch (Exception ignored) { }
        return asset(assetPadrao, "application/javascript");
    }

    private WebResourceResponse js(byte[] b) {
        return new WebResourceResponse("application/javascript", "utf-8", new ByteArrayInputStream(b));
    }

    private WebResourceResponse asset(String caminho, String tipo) {
        try { return new WebResourceResponse(tipo, "utf-8", getAssets().open(caminho)); }
        catch (Exception e) { return vazio(404); }
    }

    private WebResourceResponse vazio(int status) {
        return new WebResourceResponse("text/plain", "utf-8", status, "Not Found", null, new ByteArrayInputStream(new byte[0]));
    }

    private static byte[] ler(InputStream i) throws java.io.IOException {
        ByteArrayOutputStream o = new ByteArrayOutputStream();
        byte[] buf = new byte[16384];
        int n;
        while ((n = i.read(buf)) > 0) o.write(buf, 0, n);
        i.close();
        return o.toByteArray();
    }

    private class Ponte {
        @JavascriptInterface
        public void copiar(final String texto) {
            runOnUiThread(() -> {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("Caixa Tostes", texto));
            });
        }

        @JavascriptInterface
        public void salvarArquivo(final String nome, final String texto) {
            new Thread(() -> {
                String msg;
                try {
                    byte[] b = texto.getBytes(StandardCharsets.UTF_8);
                    if (Build.VERSION.SDK_INT >= 29) {
                        ContentValues cv = new ContentValues();
                        cv.put(MediaStore.MediaColumns.DISPLAY_NAME, nome);
                        cv.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                        cv.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Caixa Tostes");
                        Uri uri = getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, cv);
                        if (uri == null) throw new Exception("sem espaço");
                        try (OutputStream o = getContentResolver().openOutputStream(uri)) { o.write(b); }
                        msg = "Backup salvo em Downloads › Caixa Tostes";
                    } else {
                        File pasta = new File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "");
                        //noinspection ResultOfMethodCallIgnored
                        pasta.mkdirs();
                        File f = new File(pasta, nome);
                        try (OutputStream o = new FileOutputStream(f)) { o.write(b); }
                        msg = "Backup salvo em " + f.getAbsolutePath();
                    }
                } catch (Exception e) {
                    msg = "Não consegui salvar o backup";
                }
                final String m = msg;
                runOnUiThread(() -> Toast.makeText(MainActivity.this, m, Toast.LENGTH_LONG).show());
            }).start();
        }
    }

    /* voltar: fecha a janela ou a comanda aberta; se não houver nada aberto, só minimiza (o caixa não fecha) */
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        web.evaluateJavascript(
            "(function(){var d=document.getElementById('dlg'),c=document.getElementById('cmd');" +
            "if((d&&d.classList.contains('on'))||(c&&c.classList.contains('aberta'))){" +
            "document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return 1}return 0})()",
            r -> { if (!"1".equals(r)) moveTaskToBack(true); });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
}
