import type { ReactNode } from 'react'
import { partners } from '@libs/i18n/locales/partners'
import { Badge } from '@libs/react-shared/ui/badge'

interface BadgeBase {
  href: string
  title?: string
  rel?: string
}

/** An image badge hotlinked from the directory, or an inline-markup badge. */
type Badge = BadgeBase &
  (
    | { src: string; alt: string; width: number; height: number; className?: string }
    | { content: ReactNode }
  )

/**
 * The chip every badge sits in. The wall collects badges designed by dozens of
 * different sites; without a shared frame they read as unrelated decorations. One
 * box, one height and one border is what turns them into a set.
 */
const BADGE_CHIP =
  'inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E8E8E8] bg-white px-3'

/**
 * Desaturated at rest, the badge's own colours on hover.
 *
 * The filter has to sit on each anchor rather than on the row: a filter on a parent
 * applies to the rendered subtree, so a child could never undo it on hover.
 *
 * Hover also answers the one caveat of restyling badges at all — some directories ask
 * that theirs be shown exactly as supplied, and hovering restores it as supplied.
 */
const BADGE_TONE = 'grayscale opacity-75 transition duration-200 hover:grayscale-0 hover:opacity-100'

/**
 * Directory badge wall for the noindex `/partners` page. The page is unlinked
 * (orphan) and absent from the sitemap; every outbound link is nofollow.
 *
 * Renders the count chip and the wrapping grid — the page owns padding and width.
 */
export function PartnersBadges() {
  // Newest badge first. Display dimensions are the artwork's own; every badge renders at
  // the same height inside the chip, so the declared numbers only keep the aspect ratio.
  const badges: Badge[] = [
    {
      href: 'https://saascity.io',
      src: 'https://saascity.io/badges/featured-dark.svg',
      alt: partners.badges.featuredOnSaasCity,
      rel: 'noopener noreferrer nofollow',
      width: 210,
      height: 80,
    },
    {
      href: 'https://linksalad.me/projects/qbotoexcel?utm_source=badge',
      src: 'https://linksalad.me/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnLinkSalad,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://smolspot.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://smolspot.com/smolspot/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSmolSpot,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://launch01.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://r2.direasy-multi-tenant.focusapps.app/uploads/616d0b1a-3979-4b8c-94d1-b4f1fedd3ead/1782997254784/3uiqk91geh6/featured-on-light.svg',
      alt: partners.badges.featuredOnLaunch01,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://lookingfortools.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://lookingfortools.com/lookingfortools/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnLookingForTools,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://smolsaas.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://smolsaas.com/smolsaas/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSmolSaas,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://smollist.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://smollist.com/smollist/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSmolList,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://shiplaun.ch/projects/qbotoexcel?utm_source=badge',
      src: 'https://shiplaun.ch/shiplaunch/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnShipLaunch,
      rel: 'noopener noreferrer nofollow',
      width: 150,
      height: 44,
    },
    {
      href: 'https://toolquix.com',
      src: 'https://toolquix.com/assets/badge-featured.svg',
      alt: partners.badges.featuredOnToolquix,
      rel: 'noopener noreferrer nofollow',
      width: 240,
      height: 54,
    },
    {
      href: 'https://smolstartup.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://smolstartup.com/smolstartup/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSmolStartup,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://shipthing.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://shipthing.com/shipthing/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnShipThing,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://smollaunchpad.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://smollaunchpad.com/smollaunchpad/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSmolLaunchpad,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://findtop.tools/projects/qbotoexcel?utm_source=badge',
      src: 'https://findtop.tools/findtoptools/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnFindTopTools,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://1000tools.best/projects/qbotoexcel?utm_source=badge',
      src: 'https://1000tools.best/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOn1000Tools,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://devhub.best/projects/qbotoexcel?utm_source=badge',
      src: 'https://r2.direasy-multi-tenant.focusapps.app/uploads/616d0b1a-3979-4b8c-94d1-b4f1fedd3ead/1783239702078/53yqmim54zv/featured-on-light.svg',
      alt: partners.badges.featuredOnDevHub,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://smolhunt.com/projects/qbotoexcel?utm_source=badge',
      src: 'https://smolhunt.com/smolhunt/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSmolHunt,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://saashunt.best/projects/qbotoexcel?utm_source=badge',
      src: 'https://saashunt.best/images/badges/featured-on-light.svg',
      alt: partners.badges.featuredOnSaasHunt,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://boostdomainrating.com/item/qbotoexcel.com?utm_source=badge',
      src: 'https://boostdomainrating.com/api/badge/qbotoexcel.com',
      alt: partners.badges.listedOnBoostDomainRating,
      rel: 'noopener noreferrer nofollow',
      width: 206,
      height: 40,
    },
    {
      href: 'https://sitepatent.com/?utm_source=qbotoexcel.com&utm_medium=badge',
      src: 'https://sitepatent.com/api/badge?style=classic',
      alt: partners.badges.featuredOnSitePatent,
      rel: 'nofollow noopener noreferrer',
      width: 157,
      height: 40,
    },
    {
      href: 'https://mediapronet.com/?utm_source=qbotoexcel.com&utm_medium=badge',
      src: 'https://mediapronet.com/api/badge?style=classic',
      alt: partners.badges.featuredOnMediaProNet,
      rel: 'nofollow noopener noreferrer',
      width: 157,
      height: 40,
    },
    {
      href: 'https://codetrendy.com/?utm_source=qbotoexcel.com&utm_medium=badge',
      src: 'https://codetrendy.com/api/badge?style=classic',
      alt: partners.badges.featuredOnCodeTrendy,
      rel: 'nofollow noopener noreferrer',
      width: 157,
      height: 40,
    },
    {
      href: 'https://launchpadly.co/startup/qbotoexcel?ref=badge',
      src: 'https://launchpadly.co/embed/badges/startup/qbotoexcel.svg?variant=listed-on',
      alt: partners.badges.listedOnLaunchpadly,
      rel: 'noopener noreferrer nofollow',
      width: 217,
      height: 40,
    },
    {
      href: 'https://postyourstartup.co/startup/qbotoexcel?ref=badge',
      src: 'https://postyourstartup.co/api/badge/qbotoexcel?theme=light',
      alt: partners.badges.featuredOnPostYourStartup,
      rel: 'noopener noreferrer nofollow',
      width: 154,
      height: 40,
    },
    {
      href: 'https://launchzone.co/tools/qbotoexcel',
      src: 'https://launchzone.co/badge.svg',
      alt: partners.badges.featuredOnLaunchZone,
      rel: 'noopener noreferrer nofollow',
      width: 114,
      height: 40,
    },
    {
      href: 'https://www.aitoolzdir.com',
      title: partners.badges.aiToolzDirName,
      content: (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="7" height="7" x="3" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="3" rx="1" />
            <rect width="7" height="7" x="14" y="14" rx="1" />
            <rect width="7" height="7" x="3" y="14" rx="1" />
          </svg>
          <span className="text-sm font-semibold">{partners.badges.aiToolzDirName}</span>
        </>
      ),
    },
    {
      href: 'https://whatisaitools.com/',
      title: partners.badges.whatIsAiToolsName,
      content: (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
            <path d="M9 18h6" />
            <path d="M10 22h4" />
          </svg>
          <span className="text-sm font-semibold">{partners.badges.whatIsAiToolsName}</span>
        </>
      ),
    },
    {
      href: 'https://nextlaunch.io/projects/qbotoexcel',
      src: 'https://nextlaunch.io/images/badges/top1-light.svg',
      alt: partners.badges.nextLaunchTop1Winner,
      rel: 'noopener noreferrer nofollow',
      width: 177,
      height: 40,
    },
    {
      href: 'https://startupfa.st',
      src: 'https://startupfa.st/images/badges/powered-by-light.svg',
      alt: partners.badges.poweredByStartupFast,
      rel: 'noopener noreferrer nofollow',
      width: 95,
      height: 40,
    },
    {
      href: 'https://ai-findr.com/',
      title: partners.badges.aiFindrName,
      content: (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span className="text-sm font-semibold">{partners.badges.aiFindrName}</span>
        </>
      ),
    },
    {
      href: 'https://www.seewhatnewai.com',
      title: partners.badges.seewhatnewaiName,
      content: (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            <path d="M2 12h20" />
          </svg>
          <span className="text-sm font-semibold">{partners.badges.seewhatnewaiName}</span>
        </>
      ),
    },
    {
      href: 'https://www.saashub.com/qbotoexcel?utm_source=badge&utm_campaign=badge&utm_content=qbotoexcel&badge_variant=color&badge_kind=approved',
      src: 'https://cdn-b.saashub.com/img/badges/approved-color.png?v=1',
      alt: partners.badges.approvedOnSaashub,
      rel: 'noopener noreferrer nofollow',
      width: 120,
      height: 40,
    },
    {
      href: 'https://describepicture.cc/',
      title: partners.badges.aiImageDescriberName,
      content: (
        <>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          <span className="text-sm font-semibold">{partners.badges.aiImageDescriberName}</span>
        </>
      ),
    },
    {
      href: 'https://newtool.site/item/qbotoexcel',
      src: 'https://newtool.site/badges/newtool-light.svg',
      alt: partners.badges.featuredOnNewTool,
      rel: 'noopener noreferrer nofollow',
      width: 156,
      height: 40,
    },
    {
      href: 'https://tinyhunt.dev/projects/qbotoexcel?utm_source=badge',
      src: 'https://r2.direasy-multi-tenant.focusapps.app/uploads/616d0b1a-3979-4b8c-94d1-b4f1fedd3ead/1783232956807/nynif7cioz/featured-on-light.svg',
      alt: partners.badges.featuredOnTinyHunt,
      rel: 'noopener noreferrer nofollow',
      width: 136,
      height: 40,
    },
    {
      href: 'https://www.aitoolgo.com',
      title: partners.badges.aiToolGoName,
      content: <span className="text-sm font-semibold">{partners.badges.aiToolGoName}</span>,
    },
    {
      href: 'https://altern.ai/ai/qbo-to-excel-converter',
      src: 'https://data.altern.ai/alternbadge.png',
      alt: partners.badges.featuredOnAltern,
      width: 114,
      height: 40,
    },
    {
      href: 'https://bowora.com/?via=07g9xedp',
      content: (
        <>
          <svg width="22" height="22" viewBox="0 0 150 150" fill="none" aria-hidden="true">
            <g transform="translate(31.1875, 18.1874)" fill="#000">
              <path d="M87.5343464,15.4046144 C88.0800499,16.2992254 87.7980596,17.4698555 86.9050901,18.0165331 C86.0121207,18.5633415 84.8423829,18.2806539 84.2966794,17.3859122 C81.7117678,13.1474282 78.0968081,9.80172458 73.4648555,7.33755659 L73.4485366,7.32879615 C68.8772902,4.83909213 63.5398394,3.61244746 57.444409,3.61244746 L9.3017365,3.61244746 C7.67506992,3.61244746 6.3960609,3.83953898 5.49238625,4.41819874 L5.45674581,4.4405444 C4.79524344,4.84409996 4.32995935,5.45833757 4.0239476,6.27503287 C3.73947677,7.26368123 3.60644521,8.42777375 3.60644521,9.76432926 L3.60644521,103.544841 C3.60644521,104.950303 3.75631787,106.263062 4.0658545,107.495669 C4.27578065,108.239391 4.6709588,108.810258 5.28428782,109.184211 L5.31979771,109.20657 C6.22347236,109.785151 7.50248138,110.012269 9.12927851,110.012269 L59.1699028,110.012269 C63.7602097,110.012269 68.0783175,109.267239 72.1226597,107.769727 C76.1497692,106.173758 79.6895314,103.98404 82.7378993,101.19469 C83.5107618,100.487317 84.7118318,100.541579 85.4181132,101.315897 C86.1243946,102.090216 86.0708687,103.293142 85.2967007,104.000384 C81.9088999,107.100795 77.9767011,109.539466 73.4985376,111.311429 L73.4602862,111.326073 C68.9979194,112.981273 64.2351545,113.8126 59.1699028,113.8126 L9.12927851,113.8126 C6.62504751,113.8126 4.6896276,113.307371 3.2936448,112.419559 C1.8549718,111.536324 0.878319095,110.227096 0.397499432,108.466901 L0.387969203,108.430944 C0.00649891912,106.918395 -0.1875,105.289999 -0.1875,103.544841 L-0.1875,9.76432926 C-0.1875,7.97589194 0.0187707215,6.42738608 0.409379582,5.11588281 L0.444889478,5.00826015 C1.06187393,3.31376875 2.08082518,2.0552073 3.46675555,1.20522233 C4.8626078,0.317842042 6.79815825,-0.1874 9.3017365,-0.1874 L57.444409,-0.1874 C64.2296714,-0.1874 70.1626962,1.21570871 75.252361,3.98591679 C80.5093922,6.78394907 84.5995579,10.5933023 87.5343464,15.4046144 Z" />
              <path d="M18.1870648,100.8126 C16.6872227,100.8126 15.520287,100.518396 14.687172,99.9299894 C13.9369898,99.4256779 13.4369118,98.6692106 13.1873299,97.6604566 C12.9372256,96.567738 12.8125,95.3909238 12.8125,94.130538 L12.8125,19.2423752 C12.8125,17.9815965 12.9372256,16.8888779 13.1873299,15.9647434 C13.5207588,14.9559894 14.0622378,14.1995221 14.8124201,13.6952106 C15.6459269,13.1068035 16.8124708,12.8126 18.3128353,12.8126 L53.1886048,12.8126 C57.8554332,12.8126 61.9387285,13.8632708 65.4386213,15.9647434 C69.0219693,18.066085 71.8139951,20.9235009 73.8135234,24.537515 C75.8135741,28.1519222 76.7720677,32.1020566 76.688482,36.3885735 C76.7720677,38.5740106 76.5218328,40.7170071 75.9382997,42.8183487 C75.3548972,44.9198213 74.4798587,46.8946265 73.3134454,48.7439434 C72.2298343,50.5090336 70.8552402,51.9800514 69.188096,53.1563416 C71.438251,54.5853115 73.3548465,56.4346284 74.9381438,58.7036372 C76.5213104,60.9731699 77.729386,63.4943345 78.5626316,66.2681788 C79.3971832,69.0416301 79.8125,71.9416177 79.8125,74.9670938 C79.7302203,78.5811079 79.0628402,81.9848831 77.8129717,85.1790743 C76.5631033,88.2891699 74.771364,91.0204424 72.4380151,93.3735468 C70.1045356,95.7271752 67.3963567,97.576361 64.3126949,98.9208424 C61.2291637,100.181752 57.9374518,100.8126 54.437559,100.8126 L18.186673,100.8126 L18.1870648,100.8126 Z" fillRule="nonzero" />
            </g>
          </svg>
          <span className="flex flex-col leading-[1.2]">
            <span className="text-[10px]">{partners.badges.boworaFeaturedOn}</span>
            <span className="text-sm font-bold">{partners.badges.boworaName}</span>
          </span>
        </>
      ),
    },
    {
      href: 'https://launched.tools/tools/qbotoexcel',
      content: (
        <>
          <span className="flex size-[22px] items-center justify-center rounded-md bg-[#C6F94E]">
            <svg width="13" height="13" viewBox="128 120 264 264" aria-hidden="true">
              <path d="M214 120 L392 120 L392 298 Z" fill="#15170F" />
              <path d="M156 356 L322 190" stroke="#15170F" strokeWidth="78" fill="none" />
            </svg>
          </span>
          <span className="flex flex-col leading-[1.2]">
            <span className="text-xs font-bold text-[#15170F]">{partners.badges.featuredOnLaunchedTools}</span>
            <span className="text-[10px] text-[#878C79]">{partners.badges.launchedToolsReviewed}</span>
          </span>
        </>
      ),
    },
    {
      href: 'https://uno.directory',
      src: 'https://uno.directory/uno-directory.svg',
      alt: partners.badges.listedOnUnoDirectory,
      width: 133,
      height: 40,
    },
    {
      href: 'https://aiagentsdirectory.com/agent/qbotoexcel',
      src: 'https://aiagentsdirectory.com/featured-badge.svg?v=2024',
      alt: partners.badges.featuredOnAiAgentsDirectory,
      title: partners.badges.aiAgentsDirectoryTitle,
      width: 160,
      height: 40,
    },
    {
      href: 'https://dang.ai',
      src: 'https://assets.dang.ai/badges/dang-verified-light.png',
      alt: partners.badges.verifiedOnDang,
      width: 111,
      height: 40,
    },
    {
      href: 'https://sellwithboost.com',
      src: 'https://sellwithboost.com/badge/listing.svg',
      alt: partners.badges.listedOnSellWithBoost,
      rel: 'noopener noreferrer nofollow',
      width: 160,
      height: 40,
    },
    {
      href: 'https://submitaitools.org',
      src: 'https://submitaitools.org/static_submitaitools/images/submitaitools.png',
      alt: partners.badges.featuredOnSubmitAiTools,
      width: 120,
      height: 40,
      className: 'rounded-md',
    },
    {
      href: 'https://fuun.fun',
      src: 'https://pic1.imgdb.cn/i/0341I88YnpkSEo9lQrPJew.svg',
      alt: partners.badges.featuredOnFuun,
      rel: 'noopener noreferrer nofollow',
      width: 148,
      height: 40,
    },
    {
      href: 'https://xinquji.com',
      src: 'https://xinquji.com/badge?lang=en',
      alt: partners.badges.featuredOnXinquji,
      rel: 'noopener noreferrer nofollow',
      width: 148,
      height: 40,
    },
    {
      href: 'https://www.aiheron.com/',
      src: 'https://frogdr.com/aiheron.com/badge-white.svg?badge=1&s=ui',
      alt: partners.badges.featuredOnAiheron,
      title: partners.badges.aiheronTitle,
      width: 185,
      height: 40,
    },
    {
      href: 'https://twelve.tools',
      src: 'https://twelve.tools/badge0-white.svg',
      alt: partners.badges.featuredOnTwelveTools,
      width: 148,
      height: 40,
    },
    {
      href: 'https://www.toolpilot.ai/',
      src: 'https://www.toolpilot.ai/cdn/shop/files/f-w_690x151_crop_center.png',
      alt: partners.badges.featuredOnToolpilot,
      width: 183,
      height: 40,
    },
    {
      href: 'https://toolhunter.ai/ai-tool/qbo-to-excel?ref=badge',
      src: 'https://toolhunter.ai/badge/qbo-to-excel.svg?theme=light',
      alt: partners.badges.featuredOnToolhunter,
      width: 160,
      height: 40,
    },
  ]

  return (
    <div className="flex flex-col items-center gap-6">
      <Badge variant="secondary">
        {badges.length} {partners.badgeCountLabel}
      </Badge>
      <div className="flex flex-wrap items-start justify-center gap-4">
        {badges.map((badge) => (
          <a
            key={'src' in badge ? badge.src : badge.href}
            href={badge.href}
            title={badge.title}
            target="_blank"
            rel={badge.rel ?? 'noopener nofollow'}
            className={`${BADGE_CHIP} ${BADGE_TONE}`}
          >
            {'src' in badge ? (
              <img
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                loading="lazy"
                className={`h-7 w-auto${badge.className ? ` ${badge.className}` : ''}`}
              />
            ) : (
              badge.content
            )}
          </a>
        ))}
      </div>
    </div>
  )
}
