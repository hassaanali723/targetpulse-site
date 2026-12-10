// Reloads the page once when its own JavaScript or CSS files fail to load.
//
// Why: every deploy builds files with new names under /_next/static and the old
// ones are gone. A browser (or Googlebot, which often runs a page's scripts some
// time after it fetched the HTML) that still holds HTML from the previous build
// then asks for files that now return 404. React cannot finish loading and
// Next.js shows "Application error: a client-side exception has occurred".
// Google indexed exactly that text for /?ref=swipetolaunch on 2026-12-10.
//
// A reload fetches fresh HTML that matches the current files, so the page works.
// Guards against a reload loop:
//   - only files under /_next/static/ count (third-party scripts are ignored);
//   - at most one reload per 30 seconds per tab (sessionStorage);
//   - never when storage is blocked, and never when this load already was a reload.
//
// It runs as an inline script near the top of <head>. Next.js puts a few async
// script tags above it, so a file that failed before this script ran is caught
// by the check on window load (Resource Timing responseStatus). app/global-error.tsx
// uses the same rule for chunk errors that reach React.

const SCRIPT = `(function(){
var KEY='giggal-asset-reload';
function wasReload(){try{var n=performance.getEntriesByType('navigation')[0];return !!n&&n.type==='reload'}catch(e){return false}}
function reloadOnce(){
  if(wasReload())return;
  try{var now=Date.now(),last=+(sessionStorage.getItem(KEY)||0);if(now-last<30000)return;sessionStorage.setItem(KEY,String(now))}catch(e){return}
  location.reload();
}
function isChunkError(x){
  if(!x)return false;
  var name=x.name||'',msg=String(x.message||x);
  return name==='ChunkLoadError'||/ChunkLoadError|Loading (CSS )?chunk \\S+ failed/i.test(msg);
}
window.__giggalAssetReload=reloadOnce;
window.__giggalIsChunkError=isChunkError;
window.addEventListener('error',function(e){
  var t=e.target;
  if(t&&t!==window&&t.tagName){
    var url=t.src||t.href||'';
    if((t.tagName==='SCRIPT'||t.tagName==='LINK')&&url.indexOf('/_next/static/')!==-1)reloadOnce();
    return;
  }
  if(isChunkError(e.error||e.message))reloadOnce();
},true);
window.addEventListener('unhandledrejection',function(e){if(isChunkError(e.reason))reloadOnce()});
window.addEventListener('load',function(){
  try{var r=performance.getEntriesByType('resource');for(var i=0;i<r.length;i++){var x=r[i];if(x.name.indexOf('/_next/static/')!==-1&&x.responseStatus>=400){reloadOnce();return}}}catch(e){}
});
})();`

export default function AssetReload() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
}
