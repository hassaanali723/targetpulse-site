// Badges for the "Featured on" section above the FAQ on the home page (components/landing/FeaturedOn.tsx).
//
// Each entry is the code a launch directory gave us when it listed Giggal.ai, kept exactly as issued, because the
// directories' checkers look for their own badge and link on our site. These are reciprocal links: the directory
// links to giggal.ai and we link back. They are the agreed exception to the rule that outbound links on giggal.ai are
// nofollow, so do not add nofollow to them.
// Source: "Giggal x Puremail DR increase" sheet, "Giggal Backlinks" tab, the 39 orange rows (8 Dec 2026), plus 19 new
// orange rows (rows 31-64, 8 Dec 2026), plus 28 new orange rows
// (rows 69-238, 11 Dec 2026), plus 23 new orange rows (rows 127-218, 14 Dec 2026), plus 43 new
// orange rows (rows 130-203, 17 Dec 2026). ListYourProject and AI Tools Directory issued a plain text link, kept as issued.
export const FEATURED_BADGES: string[] = [
  // aijustbetter.com (sheet row 5)
  `<a href="https://aijustbetter.com/item/giggal.ai" target="_blank" rel="noopener" title="Giggal.ai: Detailed review, analysis and comparison on AI Just Better">
      <img src="https://cdn.aijustbetter.com/badges/badge-dark.svg" alt="Featured on AIJustBetter.com" width="212" height="55" />
    </a>`,
  // thesaasdir.com (sheet row 22)
  `<a href="https://thesaasdir.com/product/giggal-ai?ref=badge" rel="dofollow">
  <img src="https://thesaasdir.com/badge/giggal-ai.svg" alt="Featured on TheSaaSDir" width="160" height="44">
</a>`,
  // launchedtools.com (sheet row 23)
  `<a href="https://launched.tools/tools/giggal-ai" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;background:#FFFFFF;border:1px solid #D4D7C9;border-radius:10px;padding:8px 12px;text-decoration:none;font-family:sans-serif">
  <span style="width:22px;height:22px;border-radius:6px;background:#C6F94E;display:inline-flex;align-items:center;justify-content:center">
    <svg width="13" height="13" viewBox="128 120 264 264"><path d="M214 120 L392 120 L392 298 Z" fill="#15170F"></path><path d="M156 356 L322 190" stroke="#15170F" stroke-width="78" fill="none"></path></svg>
  </span>
  <span style="display:flex;flex-direction:column;line-height:1.2">
    <span style="font-weight:700;font-size:12px;color:#15170F">Featured on launched.tools</span>
    <span style="font-size:10px;color:#878C79">REVIEWED ✓</span>
  </span>
</a>`,
  // fazier.com (sheet row 24)
  `<a href="https://fazier.com/launches/giggal.ai" target="_blank"><img src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light" width=120 alt="Fazier badge" /></a>`,
  // kittylaunch.com (sheet row 25)
  `<a href="https://kittylaunch.com/p/giggalai?utm_source=badge" target="_blank" rel="noopener">
  <img src="https://kittylaunch.com/api/public/badges/launch_badge.svg?style=pill&theme=light" width="296" alt="Giggal.ai, Verified by KittyLaunch" data-kittylaunch-badge="1" />
</a>`,
  // uno.directory (sheet row 26)
  `<a href="https://uno.directory" target="_blank" rel="noopener">
  <img src="https://uno.directory/uno-directory.svg" alt="Listed on Uno Directory" width="120" height="30" />
</a>`,
  // daniellaunches.com (sheet row 27)
  `<a href="https://daniellaunches.com" target="_blank">
  <img src="https://daniellaunches.com/badge-light.svg" alt="Featured on DanielLaunches" width="220" height="48" />
</a>`,
  // easylaunch.dev (sheet row 28)
  `<a href="https://easylaunch.dev/saas/giggal-ai" target="_blank" rel="noopener">
  <img src="https://easylaunch.dev/badge/easylaunch-badge-light.svg"
       alt="Featured on EasyLaunch" width="188" height="56" />
</a>`,
  // lemonlaunch.dev (sheet row 29)
  `<a href="https://lemonlaunch.dev/saas/giggal-ai" target="_blank" rel="noopener">
  <img src="https://lemonlaunch.dev/badge/lemonlaunch-badge-light.svg"
       alt="Featured on LemonLaunch" width="188" height="56" />
</a>`,
  // launch-list.org (sheet row 30)
  `<a href="https://launch-list.org/product/giggalai" target="_blank" style="display: block; width: fit-content;">
  <img src="https://launch-list.org/badges/svg/launch_list_badge_live.svg" alt="Launch List Badge" style="height: 50px;" />
</a>`,
  // launchandloop.com (sheet row 47)
  `<a href="https://launchandloop.com/product/giggal" target="_blank" rel="dofollow">
  <img src="https://launchandloop.com/api/badge/giggal?theme=dark" alt="Giggal on Launch & Loop" width="170" height="46" />
</a>`,
  // launchbear.co (sheet row 48)
  `<a href="https://launchbear.co/products/giggal?ref=badge" target="_blank"><img src="https://launchbear.co/badge-light.svg" alt="Featured on LaunchBear" width="200" height="54" /></a>`,
  // listmysaas.xyz (sheet row 49)
  `<div class="listmysaas-badge-embed" style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;max-width:100%;">
  <a href="https://listmysaas.xyz" target="_blank" rel="noopener">
    <img src="https://listmysaas.xyz/listmysaasbadgenormal.svg" alt="Featured on ListMySaaS" width="125" height="44" loading="lazy" decoding="async" />
  </a>
</div>`,
  // pavelaunch.com (sheet row 50)
  `<a href="https://www.pavelaunch.com/p/b1ab3c12-1ccc-4f54-ab18-25d962034bae"><img src="https://www.pavelaunch.com/api/embed?type=featured&theme=light" alt="On PaveLaunch" width="200" height="54" /></a>`,
  // findly.tools (sheet row 52)
  `<a href="https://findly.tools/giggal?utm_source=giggal" target="_blank" rel="noopener noreferrer">
  <img src="https://findly.tools/badges/findly-tools-badge-light.svg" alt="Featured on Findly.tools" width="175" height="55" />
</a>`,
  // listbulb.com (sheet row 53)
  `<a href="https://www.listbulb.com/tools/giggal" target="_blank" rel="noopener">
  <img src="https://www.listbulb.com/featured-on-listbulb-light.svg" alt="Featured on ListBulb" height="240" />
</a>`,
  // launchai.tools (sheet row 54)
  `<a href="https://launchai.tools" target="_blank" rel="noopener" data-launchai-badge="featured" aria-label="Featured on LaunchAI: Giggal.ai" style="display:inline-flex;align-items:center;gap:10px;padding:10px 13px;border:1px solid #1f2a24;border-radius:6px;background:#f8f8f6;color:#17211b;font-family:Arial,Helvetica,sans-serif;text-decoration:none;"><span aria-hidden="true" style="display:block;width:34px;height:34px;flex:0 0 auto;overflow:hidden;border-radius:5px;"><img src="https://launchai.tools/brand/launchai-rocket-mark-web.png" alt="" width="34" height="34" loading="lazy" decoding="async" style="display:block;width:100%;height:100%;object-fit:contain;border-radius:inherit;" /></span><span style="display:grid;gap:2px;line-height:1.05;"><span style="color:#5f6966;font-size:11px;font-weight:700;letter-spacing:0;text-transform:uppercase;">Featured on</span><strong style="font-size:19px;font-weight:800;letter-spacing:0;">LaunchAI</strong></span></a>`,
  // madelaunch.com (sheet row 56)
  `<a href="https://madelaunch.com/products/giggal" target="_blank" title="Giggal on MadeLaunch"><img src="https://madelaunch.com/public/images/badges/launched-light.svg" alt="Launched on MadeLaunch" width="190" height="54"></a>`,
  // thelaunchfeed.com (sheet row 57)
  `<a href="https://thelaunchfeed.com/launch/giggal.ai" target="_blank" title="Featured on The Launch Feed"><img src="https://thelaunchfeed.com/api/badge/featured?theme=light&site=giggal.ai" alt="Featured on The Launch Feed" width="220" height="48" /></a>`,
  // prodlaunchpad.com (sheet row 58)
  `<a href="https://prodlaunchpad.com/product/giggalai" target="_blank" rel="noopener"><img src="https://prodlaunchpad.com/badges/prodlaunchpad-badge-light.svg" alt="Featured on ProdLaunchPad" width="200" height="54" /></a>`,
  // twelve.tools (sheet row 59)
  `<a href="https://twelve.tools" target="_blank"><img src="https://twelve.tools/badge0-white.svg" alt="Featured on Twelve Tools" width="148" height="40"></a>`,
  // althunt.io (sheet row 66)
  `<a href="https://althunt.io/compare/giggal-vs-zerobounce" target="_blank" rel="noopener">
  <img src="https://althunt.io/api/badge/giggal-vs-zerobounce.svg?style=featured&theme=light" alt="Featured on AltHunt" width="168" height="36" />
</a>`,
  // toollisted.com (sheet row 67)
  `<a href="https://www.toollisted.com?utm_source=website&utm_medium=badge&utm_campaign=free_submission" target="_blank" rel="noopener">
  <img src="https://www.toollisted.com/badges/toollisted-badge-light.png" alt="Featured on ToolListed" width="171" height="54" />
</a>`,
  // listmaro.com (sheet row 68)
  `<a href="https://listmaro.com" target="_blank" rel="noopener" data-listmaro="36f72e5b31f246f58ead364726844e39"><img src="https://listmaro.com/badge.svg" alt="Listed on Listmaro" width="148" height="40" /></a>`,
  // norohunt.com (sheet row 71)
  `<a href="https://www.norohunt.com" target="_blank" rel="noopener">
  <img src="https://www.norohunt.com/images/norohunt-light.svg" alt="Featured on NoroHunt" width="185" height="48" />
</a>`,
  // launchwall.online (sheet row 72)
  `<a href="https://launchwall.online/launchcal" target="_blank" rel="noopener noreferrer"><img src="https://launchwall.online/badge.svg" alt="Listed on LaunchCal" width="160" height="42" /></a>`,
  // skylaun.ch (sheet row 73)
  `<a href="https://skylaun.ch/dev-tools/giggal" target="_blank" rel="noopener">
  <img src="https://skylaun.ch/badge/skylaunch-badge-light.svg"
       alt="Featured on Sky Launch" width="188" height="56" />
</a>`,
  // roozna.com (sheet row 77)
  `<a href="https://roozna.com/project/giggal" target="_blank" rel="noopener">
  <img src="https://roozna.com/api/badge/giggal" alt="Featured on Roozna" width="200" height="50" />
</a>`,
  // mydentify.com (sheet row 78)
  `<a href="https://mydentify.com/" aria-label="Listed on Mydentify"><img src="https://mydentify.com/badges/listed-on-mydentify.svg" alt="Listed on Mydentify" width="176" height="32"></a>`,
  // launchpaddock.com (sheet row 79)
  `<a href="https://launchpaddock.com/directory/email-verification-service-bulk-e" target="_blank" rel="dofollow"><img src="https://launchpaddock.com/badge.svg" alt="Featured on LaunchPaddock" /></a>`,
  // indieascent.com (sheet row 80)
  `<a href="https://indieascent.com/p/giggal?ia_badge=1">
  <img src="https://indieascent.com/badge/standard-dark.svg"
       alt="Marked on IndieAscent" width="200" height="54">
</a>`,
  // verifieddr.com (sheet row 82)
  `<a href="https://verifieddr.com/website/giggal-ai" target="_blank"><img src="https://verifieddr.com/badge/giggal-ai.svg?metric=dr" alt="Verified DR - Verified Domain Rating for giggal.ai" width="220" height="68" /></a>`,
  // saasgrow.ai (sheet row 84)
  `<a href="https://saasgrow.ai/tools/giggal" target="_blank" rel="noopener">
  <img src="https://saasgrow.ai/badge/dark.svg" alt="Giggal is featured on saasgrow.ai" width="200" height="54" />
</a>`,
  // startupog.com (sheet row 85)
  `<a href="https://startupog.com" target="_blank" rel="noopener"><img src="https://startupog.com/startupog-badge-wide.webp" alt="Featured on StartupOG" width="250" height="54" /></a>`,
  // saaslineup.com (sheet row 88)
  `<a href="https://saaslineup.com/product/giggal-ai?ref=badge" rel="dofollow">
  <img src="https://saaslineup.com/badge/giggal-ai.svg" alt="Featured on SaaSLineup" width="160" height="44">
</a>`,
  // boostdomainrating.com (sheet row 89)
  `<a href="https://boostdomainrating.com/item/giggal.ai?utm_source=badge" target="_blank" rel="noopener noreferrer"><img src="https://boostdomainrating.com/api/badge/giggal.ai" alt="Giggal.ai - Domain Rating" style="height: 54px; width: auto;"/></a>`,
  // indielineup.com (sheet row 90)
  `<a href="https://indielineup.com/product/giggal-ai?ref=badge" rel="dofollow">
  <img src="https://indielineup.com/badge/giggal-ai.svg" alt="Featured on IndieLineup" width="160" height="44">
</a>`,
  // theaitoolsdir.com (sheet row 91)
  `<a href="https://theaitoolsdir.com/product/giggal-ai?ref=badge" rel="dofollow">
  <img src="https://theaitoolsdir.com/badge/giggal-ai.svg" alt="Featured on TheAIToolsDir" width="160" height="44">
</a>`,
  // thedevtoolsdir.com (sheet row 93)
  `<a href="https://thedevtoolsdir.com/product/giggal-ai?ref=badge" rel="dofollow">
  <img src="https://thedevtoolsdir.com/badge/giggal-ai.svg" alt="Featured on TheDevToolsDir" width="160" height="44">
</a>`,
  // amaze.directory (sheet row 31)
  `<a href="https://amaze.directory/tools/giggal-ai" target="_blank" rel="noopener" title="Giggal.ai on amaze.directory"><img src="https://amaze.directory/badge/dark.svg" alt="Giggal.ai is listed on amaze.directory" width="181" height="46"></a>`,
  // prolaunch.net (sheet row 33)
  `<a href="https://prolaunch.net" target="_blank" title="Pro Launch Featured Badge">
  <img
    src="https://prolaunch.net/images/badges/featured-light.svg"
    alt="Pro Launch Featured Badge (light theme)"
    style="width: 240px; height: auto;"
  />
</a>`,
  // semilaunch.com (sheet row 34)
  `<a href="https://semilaunch.com" target="_blank" rel="noopener">
  <img src="https://semilaunch.com/assets/badge.png" alt="Featured on SemiLaunch" width="220" height="77">
</a>`,
  // listyourproject.com (sheet row 35)
  `<a href="https://www.listyourproject.com" target="_blank" rel="noopener">ListYourProject</a>`,
  // useneedle.net (sheet row 37)
  `<a href="https://useneedle.net/directory/giggal" target="_blank" rel="noopener noreferrer">
  <img src="https://api.useneedle.net/api/directory/badges/giggal.svg" alt="Listed on Needle Directory" height="44" />
</a>`,
  // super-launch.app (sheet row 38)
  `<a href="https://super-launch.app" target="_blank"><img src="https://super-launch.app/badge/badge_light.svg" alt="Featured on Super Launch" width="200" height="54" /></a>`,
  // discoverlaunches.com (sheet row 39)
  `<a href="https://discoverlaunches.com/product/giggal-ai?ref=badge" target="_blank"><img src="https://discoverlaunches.com/badge/giggal-ai.svg" alt="Featured on DiscoverLaunches" width="212" height="48"></a>`,
  // launchdog.dev (sheet row 40)
  `<a href="https://launchdog.dev/p/giggal-ai?ref=badge"><img src="https://launchdog.dev/badges/giggal-ai.svg" alt="Launching on Launchdog" width="200" height="54"></a>`,
  // superlaunchlist.com (sheet row 41)
  `<a href="https://superlaunchlist.com?ref=https%3A%2F%2Fgiggal.ai%2F" target="_blank" rel="noopener"><img src="https://superlaunchlist.com/badge.svg" alt="Featured on SuperLaunch List" width="174" height="42"></a>`,
  // aitoolsdirectory.vip (sheet row 42)
  `<a href="https://aitoolsdirectory.vip">AI Tools Directory</a>`,
  // instantlaunch.xyz (sheet row 43)
  `<a href="https://www.instantlaunch.xyz/giggal">
  <img src="https://www.instantlaunch.xyz/badge-light.svg" alt="Verified on InstantLaunch" width="200" height="54">
</a>`,
  // toolsnetwork.co (sheet row 44)
  `<a href="https://toolsnetwork.co/tools/giggal/" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:8px;padding:9px 13px;border-radius:10px;font-family:system-ui,-apple-system,sans-serif;font-size:13px;font-weight:600;text-decoration:none;background:#0b0c11;border:1px solid #292b38;color:#ffffff"><svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true" style="flex:0 0 auto;display:block"><rect width="32" height="32" rx="7" fill="#7c5cff"/><path d="M10 10 L22 11 L16 22 Z" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><circle cx="10" cy="10" r="2.7" fill="#fff"/><circle cx="22" cy="11" r="2.7" fill="#fff"/><circle cx="16" cy="22" r="2.7" fill="#fff"/></svg>Featured on <b>Tools Network</b></a>`,
  // themicrosaasdir.com (sheet row 45)
  `<a href="https://themicrosaasdir.com/product/giggal-ai?ref=badge" rel="dofollow">
  <img src="https://themicrosaasdir.com/badge/giggal-ai.svg" alt="Featured on TheMicroSaaSDir" width="160" height="44">
</a>`,
  // swipetolaunch.com (sheet row 46)
  `<a href="https://swipetolaunch.com/p/giggal-ai?ref=badge" target="_blank" rel="noopener">
  <img src="https://swipetolaunch.com/api/badge/giggal-ai" alt="Featured on SwipeToLaunch" width="220" height="48" loading="lazy" />
</a>`,
  // dailypings.com (sheet row 60)
  `<a href="https://dailypings.com/p/email-verification-service-bulk-email-verifier" target="_blank" rel="noopener" title="Featured on DailyPings">
  <img src="https://dailypings.com/badge.svg" alt="Featured on DailyPings" width="179" height="32" />
</a>`,
  // agentwork.tools (sheet row 61)
  `<a href="https://agentwork.tools" target="_blank"><img src="https://agentwork.tools/badge/badge_transparent.svg" alt="Featured on AgentWork.Tools" width="200" height="54" /></a>`,
  // saascubes.com (sheet row 62)
  `<a href="https://saascubes.com" rel="noopener" title="Listed on SaaS Cubes">
  <img src="https://saascubes.com/images/badges/badge-light.png"
       alt="Listed on SaaS Cubes"
       width="175" height="54" />
</a>`,
  // tooldisk.com (sheet row 63)
  `<a href="https://tooldisk.com" target="_blank"><img src="https://tooldisk.com/badge/badge_transparent.svg" alt="Featured on ToolDisk.com" width="200" height="54" /></a>`,
  // alterbase.co (sheet row 64)
  `<a href="https://alterbase.co/tool/giggal" title="Listed on AlterBase"><img src="https://alterbase.co/badge/alterbase-v1-light.svg" alt="Listed on AlterBase" width="200" height="50"></a>`,
  // productlaunchify.com (sheet row 69)
  `<a 
  href="https://www.productlaunchify.com/projects/giggal"
  target="_blank"
  rel="noopener noreferrer"
  title="Featured on Product Launchify"
  aria-label="Featured on Product Launchify"
>
  <img
    src="https://www.productlaunchify.com/images/badges/powered-by-light.svg"
    alt="Featured on Product Launchify"
    width="231"
    height="55"
  />
</a>`,
  // peerpush.net (sheet row 83)
  `<a href="https://peerpush.com/p/giggalai"
  target="_blank"
  rel="noopener"
>
  <img
    src="https://peerpush.com/p/giggalai/badge.png"
    alt="Giggal.ai on PeerPush"
    width="230"
    height="65"
    loading="lazy"
    style="width: 230px; height: auto;"
  />
</a>`,
  // aitooldiscovery.com (sheet row 101)
  `<a href="https://aitooldiscovery.com" target="_blank">
  <img src="https://aitooldiscovery.com/badges/featured-1.svg"
       alt="Featured on AI Tool Discovery"
       width="200"
       height="54">
</a>`,
  // indishmarketer.com (sheet row 102)
  `<a href="https://www.indishmarketer.com/tools/marketing-automation/giggal-ai" target="_blank" rel="noopener">
  <img src="https://www.indishmarketer.com/api/directory/badge?theme=light"
       alt="Giggal.ai is featured on Indish Marketer" width="200" height="56" />
</a>`,
  // softwarecomoservicio.com (sheet row 105)
  `<a href="https://softwarecomoservicio.com">
  <img
    src="https://softwarecomoservicio.com/badge/badge-dark.svg"
    alt="Featured on Software Como Servicio"
    width="178"
    height="40"
  />
</a>`,
  // microsaasdirectory.com (sheet row 150)
  `<a href="https://microsaasdirectory.com" target="_blank" rel="noopener">
  <img src="https://microsaasdirectory.com/badge-dark.svg" alt="Featured on MicroSaaS Directory" height="44">
</a>`,
  // shipnlaunch.com (sheet row 152)
  `<a href="https://www.shipnlaunch.com/" target="_blank" rel="noopener noreferrer">
  <img src="https://www.shipnlaunch.com/badges/featured-light.svg" alt="Featured on ShipNLaunch" width="240" height="56" />
</a>`,
  // codetrendy.com (sheet row 153)
  `<a href="https://codetrendy.com/?utm_source=giggal.ai&utm_medium=badge" target="_blank" rel="nofollow noopener noreferrer">
  <img src="https://codetrendy.com/api/badge?style=classic" alt="Visit Email Verification Service &amp; Bulk Email Verifier" height="54" />
</a>`,
  // launchumo.com (sheet row 155)
  `<a href="https://launchumo.com" target="_blank" rel="noopener noreferrer" >
  <img
    src="https://launchumo.com/images/badge.webp"
    alt="Listed on Launchumo, an AI SaaS directory for indie makers"
    width="240"
    height="60"
  />
</a>`,
  // launchfinds.com (sheet row 156)
  `<a href="https://launchfinds.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://launchfinds.com/launchfinds/images/badges/featured-on-light.svg" alt="Featured on Launch Finds" style="height:44px;width:auto"/>
</a>`,
  // sameproduct.com (sheet row 219)
  `<a href="https://sameproduct.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://sameproduct.com/badages-awards.svg"
    alt="Featured on Same Product" style="height: 54px; width: auto;"/>
</a>`,
  // newtools.site (sheet row 220)
  `<a href="https://newtools.site/item/giggalai" target="_blank" rel="noopener noreferrer">
  <img src="https://newtools.site/badges/newtool-light.png" alt="Featured on NewTools.site" height="54px" width="auto" />
</a>`,
  // fastd.top (sheet row 221)
  `<a href="https://fastd.top/?utm_source=badge" target="_blank" rel="noopener"><img src="https://fastd.top/brand/fastd/badge-light.svg" alt="Featured on FastD" width="172" height="40" /></a>`,
  // supalaun.ch (sheet row 222)
  `<a href="https://supalaun.ch/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://supalaun.ch/supalaunch/images/badges/featured-on-light.svg" alt="Featured on Supa Launch" style="height:44px;width:auto"/>
</a>`,
  // launchbison.com (sheet row 223)
  `<a href="https://launchbison.com" target="_blank" rel="noopener">
  <img src="https://launchbison.com/badge-light.png" alt="Featured on Launchbison" width="198" height="62" />
</a>`,
  // makerpocket.com (sheet row 224)
  `<a href="https://makerpocket.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://makerpocket.com/makerpocket/images/badges/featured-on-light.svg" alt="Featured on Maker Pocket" style="height:44px;width:auto"/>
</a>`,
  // startupfinds.com (sheet row 225)
  `<a href="https://startupfinds.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://startupfinds.com/startupfinds/images/badges/featured-on-light.svg" alt="Featured on Startup Finds" style="height:44px;width:auto"/>
</a>`,
  // toolcurio.com (sheet row 226)
  `<a href="https://toolcurio.com" target="_blank" rel="dofollow"><img src="https://toolcurio.com/badge-light.png" alt="Featured on Toolcurio" width="200" height="54" /></a>`,
  // xlayers.dev (sheet row 227)
  `<a href="https://xlayers.dev/?utm_source=badge" target="_blank" rel="noopener"><img src="https://xlayers.dev/brand/xlayers/badge-light.svg" alt="Featured on Xlayers" width="172" height="40" /></a>`,
  // smolfind.com (sheet row 228)
  `<a href="https://smolfind.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://smolfind.com/smolfind/images/badges/featured-on-light.svg" alt="Featured on Smol Find" style="height:44px;width:auto"/>
</a>`,
  // buildfinds.com (sheet row 229)
  `<a href="https://buildfinds.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://buildfinds.com/buildfinds/images/badges/featured-on-light.svg" alt="Featured on Build Finds" style="height:44px;width:auto"/>
</a>`,
  // launchfeeds.com (sheet row 230)
  `<a href="https://launchfeeds.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://launchfeeds.com/launchfeeds/images/badges/featured-on-light.svg" alt="Featured on Launch Feeds" style="height:44px;width:auto"/>
</a>`,
  // launchranking.com (sheet row 231)
  `<a href="https://launchranking.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://launchranking.com/launchranking/images/badges/featured-on-light.svg" alt="Featured on Launch Ranking" style="height:44px;width:auto"/>
</a>`,
  // shiplaun.ch (sheet row 232)
  `<a href="https://shiplaun.ch/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://shiplaun.ch/shiplaunch/images/badges/featured-on-light.svg" alt="Featured on Ship Launch" style="height:44px;width:auto"/>
</a>`,
  // tooldirs.com (sheet row 234)
  `<a href="https://tooldirs.com" target="_blank"><img src="https://tooldirs.com/badge/badge_dark.svg" alt="Featured on ToolDirs" width="200" height="54" /></a>`,
  // aiextension.ai (sheet row 235)
  `<a href="https://aiextension.ai/item/unknown-product-giggalai" target="_blank" rel="noopener">
  <img src="https://aiextension.ai/badges/aiextension-light.svg" alt="Featured on AIExtension.ai" width="200" height="54" />
</a>`,
  // altern.ai (sheet row 237)
  `<a href="https://altern.ai/ai/giggal" target="_blank" rel="noopener"><img src="https://data.altern.ai/alternbadge.png" alt="Featured on Altern" width="200" height="43"></a>`,
  // mossai.org (sheet row 238)
  `<a href="https://mossai.org" title="Featured on MossAI">
  <img src="https://mossai.org/badge/featured.svg" alt="Featured on MossAI" width="140" height="54" loading="lazy" />
</a>`,
  // toolfame.com (sheet row 127)
  `<a href="https://toolfame.com/" target="_blank" rel="noopener noreferrer">
<img src="https://toolfame.com/badge-light.svg" alt="Featured on toolfame.com" style="height: 54px; width: auto;" />
</a>`,
  // dofollow.tools (sheet row 128)
  `<a href="https://dofollow.tools" target="_blank"><img src="https://dofollow.tools/badge/badge_light.svg" alt="Featured on Dofollow.Tools" width="200" height="54" /></a>`,
  // scrolllaunch.com (sheet row 129)
  `<a href="https://www.scrolllaunch.com/products/giggal-ai?ref=badge" target="_blank" rel="noopener">
  <img src="https://www.scrolllaunch.com/api/badge/giggal-ai" alt="Featured on ScrollLaunch" width="220" height="48" loading="lazy" />
</a>`,
  // mcpshelf.co (sheet row 151)
  `<a href="https://mcpshelf.co" title="On the shelf at MCP Shelf"><img src="https://mcpshelf.co/badge/on-the-shelf-light.svg" alt="On the shelf at MCP Shelf" width="220" height="54"></a>`,
  // newtool.site (sheet row 158)
  `<a href="https://newtool.site/item/giggalai?utm_source=giggal.ai" target="_blank" rel="noopener">
  <img src="https://newtool.site/badges/newtool-light.svg" alt="Featured on NewTool.site" height = "54px" width = "auto" />
</a>`,
  // saasbadge.com (sheet row 159)
  `<a href="https://saasbadge.com/products/giggal"><img src="https://saasbadge.com/assets/images/badge.png" alt="Listed on SaaS Badge" height="54"></a>`,
  // sohamlaunches.com (sheet row 161)
  `<a href="https://sohamlaunches.com" target="_blank" rel="noopener"><img src="https://sohamlaunches.com/badge.svg?theme=light" alt="Launched on SohamLaunches" width="250" height="54" /></a>`,
  // saashub.com (sheet row 163)
  `<a href='https://www.saashub.com/giggal-ai?utm_source=badge&utm_campaign=badge&utm_content=giggal-ai&badge_variant=color&badge_kind=approved' target='_blank'><img src="https://cdn-b.saashub.com/img/badges/approved-color.png?v=1" alt="Giggal.ai badge" style="max-width: 150px;"/></a>`,
  // toolrain.com (sheet row 164)
  `<a href="https://toolrain.com/item/giggal" target="_blank" rel="noopener noreferrer">
  <img src="https://toolrain.com/badges/badge-listed-light.svg" alt="Listed on ToolRain" style="height: 60px; width: auto;" />
</a>`,
  // sumodir.com (sheet row 165)
  `<a href="https://sumodir.com" target="_blank" rel="dofollow"><img src="https://sumodir.com/badge.png" alt="Featured on SumoDir" width="200" height="54" /></a>`,
  // publishyoursaas.com (sheet row 166)
  `<a href="https://publishyoursaas.com/listing/giggal-ai" target="_blank" rel="noopener" data-publishyoursaas-badge="giggal-ai">
  <img src="https://publishyoursaas.com/publishyoursaas-badge.svg" alt="Giggal.ai is listed on publishyoursaas" width="240" height="60">
</a>`,
  // bestsky.tools (sheet row 204)
  `<a href="https://bestsky.tools?utm_source=badge" target="_blank"><img src="https://assets.bestsky.tools/badges/featured-light.svg" alt="Featured on BestskyTools" width="150" /></a>`,
  // aifinder.site (sheet row 205)
  `<a href="https://aifinder.site" target="_blank" rel="noopener noreferrer">
  <img src="https://aifinder.site/light-badge.png" alt="Discover more AI tools at aifinder.site" style="width: 200px; height: auto;">
</a>`,
  // collectai.tools (sheet row 206)
  `<a href="https://collectai.tools" target="_blank"><img src="https://collectai.tools/badge.svg" alt="Listed on CollectAI" width="220" height="56" /></a>`,
  // direct2app.com (sheet row 207)
  `<a href="https://www.direct2app.com" target="_blank" rel="noopener">
  <img src="https://www.direct2app.com/featured-light.svg" alt="Featured On Direct2App" style="height: 54px; width: auto;" />
</a>`,
  // webspot.app (sheet row 208)
  `<a href="https://webspot.app" target="_blank" rel="noopener noreferrer">
  <img src="https://webspot.app/featured-light.svg" alt="Featured on Webspot" style="height: 54px; width: auto;" />
</a>`,
  // soproduct.com (sheet row 209)
  `<a href="https://soproduct.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://soproduct.com/badages-awards.svg"
    alt="Featured on So Product" style="height: 54px; width: auto;"/>
</a>`,
  // smollist.com (sheet row 210)
  `<a href="https://smollist.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://smollist.com/smollist/images/badges/featured-on-light.svg" alt="Featured on Smol List" style="height:44px;width:auto"/>
</a>`,
  // startuptostartup.com (sheet row 214)
  `<a href="https://startuptostartup.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://startuptostartup.com/badages-awards.svg"
    alt="Featured on Startup To Startup" style="height: 54px; width: auto;"/>
</a>`,
  // producthot.com (sheet row 215)
  `<a href="https://producthot.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://producthot.com/badages-awards.svg"
    alt="Featured on Product Hot" style="height: 54px; width: auto;"/>
</a>`,
  // findtop.tools (sheet row 216)
  `<a href="https://findtop.tools/projects/giggal-ai-9195?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://findtop.tools/findtoptools/images/badges/featured-on-light.svg" alt="Featured on Find Top Tools" style="height:44px;width:auto"/>
</a>`,
  // productwill.com (sheet row 217)
  `<a href="https://productwill.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://productwill.com/badages-awards.svg"
    alt="Featured on Product Will" style="height: 54px; width: auto;"/>
</a>`,
  // listpitch.com (sheet row 218)
  `<a href="https://listpitch.com" target="_blank" rel="noopener">
  <img src="https://listpitch.com/badge.svg" alt="Listed on listpitch.com" />
</a>`,
  // launchit.fast (sheet row 130)
  `<a href="https://launchit.fast" target="_blank" rel="noopener">
  <img src="https://launchit.fast/img/launching.svg" alt="Featured on LaunchIt" />
</a>`,
  // dododirectory.com (sheet row 131)
  `<a href="https://dododirectory.com" target="_blank" rel="noopener"><img src="https://dododirectory.com/badge-light.png" alt="Featured on DodoDirectory" width="200" height="54" /></a>`,
  // nicklaunches.com (sheet row 132)
  `<a href="https://nicklaunches.com/products/giggal-ai/" target="_blank" rel="noopener"><img src="https://nicklaunches.com/badges/featured.png" alt="Giggal.ai on Nick Launches" width="244" height="56" /></a>`,
  // launchpadly.co (sheet row 133)
  `<!-- Launchpadly — Giggal.ai (light) -->
<a href="https://launchpadly.co/startup/giggalai?ref=badge" target="_blank" rel="noopener noreferrer" data-launchpadly-badge="giggalai" data-launchpadly-badge-variant="light">
  <img src="https://launchpadly.co/embed/badges/startup/giggalai.svg?variant=light" alt="Launchpadly Startup Directory" width="220" height="48" style="display:block;border:0;" />
</a>`,
  // deeplaunch.io (sheet row 134)
  `<a href="https://deeplaunch.io" target="_blank"><img src="https://deeplaunch.io/badge/badge_light.svg" alt="Featured on DeepLaunch.io" width="200" height="54" /></a>`,
  // betterlaunch.co (sheet row 135)
  `<a href="https://www.betterlaunch.co/product/giggal"><img src="https://www.betterlaunch.co/badge-find-light.svg" alt="Giggal.ai on Better Launch" width="200" height="56"></a>`,
  // launchstreak.dev (sheet row 136)
  `<a href="https://launchstreak.dev/saas/giggal-ai" target="_blank" rel="noopener">
  <img src="https://launchstreak.dev/badge/launch-streak-badge-light.svg"
       alt="Launched on Launch Streak" width="248" height="68" />
</a>`,
  // launchaf.com (sheet row 137)
  `<a href="https://launchaf.com/" target="_blank" rel="noopener" data-launchaf-badge="true"><img src="https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2" alt="Featured on LaunchAF" width="200" height="56" /></a>`,
  // launchpanda.dev (sheet row 138)
  `<a href="https://launchpanda.dev/launches/saas/giggalai" target="_blank" rel="noopener">
  <img src="https://launchpanda.dev/images/badges/launchpanda-badge.svg" alt="Launched on LaunchPanda" width="260" height="64" />
</a>`,
  // dayslaunch.com (sheet row 139)
  `<a href="https://dayslaunch.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://dayslaunch.com/badages-awards.svg"
    alt="Featured on Days Launch" style="height: 54px; width: auto;"/>
</a>`,
  // launchsoar.com (sheet row 140)
  `<a href="https://launchsoar.com" target="_blank" rel="noopener noreferrer" data-launch-badge="true" style="display:inline-flex;align-items:center;gap:10px;padding:10px 14px;border:1px solid #e5e7eb;border-radius:9999px;background:#ffffff;color:#111827;text-decoration:none;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial;line-height:1;"><img src="https://launchsoar.com/logo.png" alt="Launch" style="height:18px;width:auto;" /><span style="display:flex;flex-direction:column;gap:2px;line-height:1.1;"><span style="font-size:12px;opacity:0.8;">Listed on</span><span style="font-size:14px;font-weight:700;">Launch</span></span></a>`,
  // smollaunch.com (sheet row 142)
  `<a href="https://smollaunch.com" target="_blank" rel="noopener">
  <img src="https://smollaunch.com/badges/featured.svg" alt="Giggal.ai — Featured on Smol Launch" loading="lazy" width="250" height="60" />
</a>`,
  // dodolaunch.com (sheet row 143)
  `<a href="https://dodolaunch.com/p/giggal-ai?ref=badge" target="_blank">
  <img src="https://dodolaunch.com/badge/giggal-ai?theme=light" alt="Giggal.ai on DodoLaunch" width="200" height="54" />
</a>`,
  // wonderlaunch.app (sheet row 144)
  `<a href="https://wonderlaunch.app/p/giggalai" target="_blank" rel="dofollow"><img src="https://wonderlaunch.app/badges/featured.svg" alt="Featured on Wonderlaunch" width="180" height="48" /></a>`,
  // launchstag.com (sheet row 145)
  `<a href="https://launchstag.com" target="_blank" rel="noopener">
  <img src="https://launchstag.com/badge-light.svg" alt="Featured on Launchstag" width="198" height="62" />
</a>`,
  // launchbuck.com (sheet row 147)
  `<a href="https://launchbuck.com/p/giggal-ai" target="_blank" rel="noopener noreferrer">
  <img src="https://launchbuck.com/badges/card-light.png" alt="Giggal.ai — Featured on LaunchBuck" width="190" height="58" />
</a>`,
  // ailaunch.space (sheet row 148)
  `<a href="https://ailaunch.space/" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: inline-block;">
  <img src="https://ailaunch.space/assets/badges/featured.svg" alt="Featured on AILaunchSpace" width="225" height="61" style="display: block;" />
</a>`,
  // launchkiwi.com (sheet row 149)
  `<a href="https://launchkiwi.com/p/giggal-ai" target="_blank" rel="noopener">
  <img src="https://launchkiwi.com/badge-light.svg" alt="Featured on LaunchKiwi" width="198" height="62" />
</a>`,
  // aifinderplus.com (sheet row 168)
  `<a href="https://aifinderplus.com/item/giggalai" target="_blank" rel="noopener noreferrer">
  <img src="https://aifinderplus.com/badge.svg" alt="Feature On aifinderplus.com" style="height: 54px; width: auto;" />
</a>`,
  // shipstry.com (sheet row 169)
  `<a href="https://shipstry.com/" target="_blank" rel="noopener noreferrer">
  <img src="https://shipstry.com/badges/featured.svg" alt="Featured on Shipstry" width="220" height="52">
</a>`,
  // utilo.io (sheet row 172)
  `<a data-utilo-verification="84702dc4442911518f2e8b47e8ff2192eee56603291d5e70132b686a3d7162a9"
  href="https://utilo.io/tools/n3ce3y3w5ua4afku08k0gb1l"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Listed on utilo"
>
  <img
    src="https://utilo.io/badges/utilo-badge-listed.svg"
    alt="Listed on utilo"
    width="320"
    height="80"
  />
</a>`,
  // aitoolfinder.com (sheet row 173)
  `<a target="_blank" href="https://www.aitoolfinder.com/"><img src="https://www.aitoolfinder.com//function/badge-generator.php?type=0&theme=light&domain=www.aitoolfinder.com" alt="#1 Product on www.aitoolfinder.com" height="84"></a>`,
  // launchorbit.co (sheet row 176)
  `<a href="https://launchorbit.co" target="_blank" rel="noopener noreferrer"><img src="https://launchorbit.co/api/badge?theme=dark&v=10" alt="Featured on Launch Orbit" width="240" height="64" /></a>`,
  // aihubs.ai (sheet row 181)
  `<a href="https://aihubs.ai" target="_blank" title="AiHubs - Discover The Best AI Tools"><img src="https://aihubs.ai/badge/featured-on-aihubs.svg" alt="Featured on AiHubs" width="220" height="56" /></a>`,
  // launchedink.com (sheet row 182)
  `<a href="https://launchedink.com/directory/" rel="nofollow"><img src="https://launchedink.com/brand/launchedink/launchedink-badge-directory-ivory.svg" width="240" alt="Find us on LaunchedInk — The Flash Book"></a>`,
  // codehype.ai (sheet row 183)
  `<a href="https://www.codehype.ai/product/giggal?utm_source=codehype_badge" target="_blank" rel="noopener noreferrer">
  <img src="https://www.codehype.ai/badges/giggal.svg?variant=find-us&v=20" alt="Featured on CodeHype" width="180" height="65" loading="lazy" decoding="async" style="display:inline-block;border:0;width:100%;max-width:180px;height:auto;max-height:65px;" />
</a>`,
  // submithunt.com (sheet row 185)
  `<a href="https://www.submithunt.com" target="_blank"><img src="https://www.submithunt.com/badge-light.svg" alt="Featured on Submit Hunt" width="240" height="66" /></a>`,
  // aat.ee (sheet row 187)
  `<a href="https://www.aat.ee/?ref=badge" target="_blank" rel="noopener" title="Featured on aat.ee">
  <img 
    src="https://www.aat.ee/images/badges/featured-badge-light.svg" 
    alt="Featured on aat.ee" 
    width="200"
    height="54"
    class="block dark:hidden"
  />
  <img 
    src="https://www.aat.ee/images/badges/featured-badge-dark.svg" 
    alt="Featured on aat.ee" 
    width="200"
    height="54"
    class="hidden dark:block"
  />
</a>`,
  // launchleague.xyz (sheet row 188)
  `<a href="https://launchleague.xyz/?product=email-verification-service-bulk-email-verifier" target="_blank">
  <img src="https://cdn.launchleague.xyz/site-images/badges/badge-light.svg" alt="LaunchLeague Badge" width="300" height="66" style="width: 300px; height: 66px;" />
</a>`,
  // abacklaunch.com (sheet row 189)
  `<a href="https://abacklaunch.com" target="_blank" rel="noopener"><img src="https://abacklaunch.com/badges/listed-on-dark.svg" alt="Listed on Aback Launch" width="150" height="32" /></a>`,
  // toolso.ai (sheet row 190)
  `<a href="https://toolso.ai" target="_blank" rel="noopener noreferrer">
  <img src="https://toolso.ai/badges/featured-light.svg" alt="Featured on Toolso.ai" />
</a>`,
  // deepbolt.xyz (sheet row 191)
  `<a href="https://deepbolt.xyz" target="_blank" rel="noopener noreferrer"><img src="https://deepbolt.xyz/deepbolt-badge.svg" width="160" alt="DeepBolt" /></a>`,
  // qoo.im (sheet row 192)
  `<a href="https://qoo.im/?utm_source=badge" target="_blank" rel="noopener"><img src="https://qoo.im/brand/qoo/badge-dark.svg" alt="Featured on Qoo.IM" width="172" height="40" /></a>`,
  // yooiu.com (sheet row 193)
  `<a href="https://yooiu.com" target="_blank" rel="noopener noreferrer"><img src="https://yooiu.com/yooiu-badge-quiet.svg" width="160" alt="Yooiu" /></a>`,
  // devtool.io (sheet row 194)
  `<a href="https://devtool.io" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;background:#10b981;color:#fff;border-radius:6px;text-decoration:none;font-family:sans-serif;font-size:14px;font-weight:600;">Listed on DevTool.io</a>`,
  // cloutstack.net (sheet row 195)
  `<a target="_blank" href="https://cloutstack.net/"><img src="https://cloutstack.net/badge/badge.png" alt="Featured on CloutStack" height="54" loading="lazy"></a>`,
  // megalaun.ch (sheet row 196)
  `<a href="https://megalaun.ch/" target="_blank" rel="noopener"><img src="https://megalaun.ch/badges/featured/asset" alt="Featured on MegaLaunch" width="220" height="64" /></a>`,
  // theresatoolfor.com (sheet row 198)
  `<a href="https://theresatoolfor.com/projects/giggal-ai-9264?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://theresatoolfor.com/theresatoolfor/images/badges/featured-on-light.svg" alt="Featured on There's A Tool For" style="height:44px;width:auto"/>
</a>`,
  // startupscrolls.com (sheet row 199)
  `<a href="https://startupscrolls.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://startupscrolls.com/startupscrolls/images/badges/featured-on-light.svg" alt="Featured on Startup Scrolls" style="height:44px;width:auto"/>
</a>`,
  // devtoolsdir.com (sheet row 200)
  `<a href="https://devtoolsdir.com/projects/giggal-ai?utm_source=badge" target="_blank" rel="noopener noreferrer">
  <img src="https://devtoolsdir.com/devtoolsdir/images/badges/featured-on-light.svg" alt="Featured on Dev Tools Dir" style="height:44px;width:auto"/>
</a>`,
  // saasfame.com (sheet row 201)
  `<a href="https://saasfame.com/" target="_blank" rel="noopener noreferrer">
<img src="https://saasfame.com/badge-light.svg" alt="Featured on saasfame.com" style="height: 54px; width: auto;" />
</a>`,
  // saasbison.com (sheet row 202)
  `<a href="https://saasbison.com" target="_blank" rel="dofollow"><img src="https://saasbison.com/badge.png" alt="Featured on SaaSBison" width="200" height="54" /></a>`,
  // starterbest.com (sheet row 203)
  `<a href="https://starterbest.com" target="_blank" rel="noopener noreferrer"> 
    <img src="https://starterbest.com/badages-awards.svg"
    alt="Featured on Starter Best" style="height: 54px; width: auto;"/>
</a>`,
]
