// Publish approved guides only on production. Previews remain noindex.
const production=process.env.CONTEXT==='production';
if(production || process.env.CONTEXT==='deploy-preview'){
const fs=require("node:fs");
const published=[];
function save(slug,html){
 if(production){
  html=html.replace('<meta name="robots" content="noindex,nofollow">','');
  const url='https://stimpsonrealty.com/'+slug;
  if(!html.includes('rel="canonical" href="'+url+'"') || /noindex/i.test(html) || published.includes(url)) throw Error('Invalid guide '+slug);
  published.push(url);
 }
 fs.writeFileSync('site/'+slug+'.html',html);
}

const template=fs.readFileSync('site/buy.html','utf8');
const data=[
  [
    "Idaho Falls",
    "22399",
    "Explore Idaho Falls homes on both sides of the Snake River, from streets near the downtown River Walk to neighborhoods farther east and west.",
    "When Idaho Falls was Eagle Rock",
    "Before there was a downtown, there was a river crossing. Travelers headed north to the Montana goldfields crossed the Snake River here, and Matt Taylor built a bridge at the settlement known as Eagle Rock. In 1891, residents voted to change the town’s name to Idaho Falls. You can still trace the shape of that early town by following the river through downtown.",
    "Explore the Friendship Garden",
    "https://www.idahofallsidaho.gov/1248/Japanese-Friendship-Garden",
    [
      "The River Walk",
      "Start along the falls on River Parkway. Cross Broadway Bridge and look back toward the west bank for a different view of the cascades."
    ],
    [
      "An Island Garden",
      "In the middle of the Snake, the Japanese Friendship Garden has a stone lantern from Tokai-Mura, Japan. Look for the winding path across the pond."
    ],
    [
      "Downtown On Foot",
      "From the river, head east along Broadway and turn onto Park Avenue. Walk the blocks around the Colonial Theater to see the old commercial district."
    ],
    [
      "Across the Snake",
      "If you’re comparing homes on opposite banks, try the Broadway and Pancheri crossings. The nearest bridge can make a bigger difference to your drive than the mileage suggests."
    ]
  ],
  [
    "Rexburg",
    "39097",
    "Explore Rexburg real estate from downtown and the BYU–Idaho campus to the residential streets climbing the hill above Main Street.",
    "From a frontier academy to a college town",
    "In 1883, settlers led by Thomas E. Ricks established a community in the Upper Snake River Valley. Five years later, Bannock Stake Academy opened. The school became Ricks College and, in 2001, BYU–Idaho. A walk south from Main Street toward campus takes you through the part of town where that history is still most visible.",
    "Read the city’s history",
    "https://www.rexburg.org/o/cor/page/history",
    [
      "The Tabernacle",
      "Built in 1911, the Rexburg Tabernacle survived the 1976 Teton Dam flood. Its facade on Center Street is one of downtown’s most recognizable landmarks."
    ],
    [
      "The Campus Hill",
      "Walk uphill from downtown toward the university. If you’re considering a nearby home, try the return trip as well to see how the grade changes block by block."
    ],
    [
      "Porter Park",
      "West of campus, look for the Idaho Centennial Carousel in Porter Park. In summer, combine a ride with a stop at the splash pad."
    ],
    [
      "Main Street",
      "Start at Main and Center and head west past the storefronts. Keep going toward U.S. 20 to see how downtown connects to the highway out of town."
    ]
  ],
  [
    "Rigby",
    "39387",
    "Browse Rigby homes and land between Idaho Falls and Rexburg, then explore Main Street, Rigby Lake and the farm roads beyond town.",
    "How a farm field helped inspire television",
    "Founded in 1884, Rigby became an incorporated town in 1903. A young Philo Farnsworth later pictured a way to build a television image one line at a time, much like the parallel rows of a plowed field. That connection between farming and invention explains the “Birthplace of Television” nickname you’ll see around town.",
    "Explore Rigby’s history",
    "https://cityofrigby.gov/city-overview/",
    [
      "Farnsworth’s idea",
      "Visit the Farnsworth TV and Pioneer Museum at 118 W 1st S. Its exhibits bring early television equipment and the everyday tools of pioneer life under one roof."
    ],
    [
      "Main Street",
      "Start at Main and State streets and explore the storefronts on foot. Rigby also serves as the Jefferson County seat, with the courthouse on Courthouse Way."
    ],
    [
      "Rigby Lake",
      "Just north of town, Jefferson County Lake is better known locally as Rigby Lake. The sandy beach makes it a natural stop on a summer afternoon."
    ],
    [
      "Along U.S. 20",
      "Rigby sits between two larger destinations. From a home outside town, follow the actual route to the highway before heading south to Idaho Falls or north to Rexburg."
    ]
  ],
  [
    "Ammon",
    "1120",
    "Explore homes east of Idaho Falls, from the streets around McCowin Park to the rising ground toward the foothills.",
    "Before Ammon, there was South Iona",
    "The village that grew into Ammon was first called South Iona. In 1893, the local Latter-day Saint congregation adopted the name Ammon, a name that stuck. Today, Ammon meets Idaho Falls along its western edge. Head east from the busy storefronts on Hitt Road and the foothills come into view.",
    "Read the Ammon historical marker",
    "https://www.hmdb.org/m.asp?m=140511",
    [
      "Hitt Road",
      "Hitt Road also goes by South 25th East. You’ll see both names as you explore the shops and restaurants near the intersection with 17th Street."
    ],
    [
      "McCowin Park",
      "Take a lap around this 18-acre park on the walking paths. The pool, splash pad, pickleball courts and ball fields give you plenty of reasons to come back."
    ],
    [
      "Ammon Road",
      "Follow 17th Street east to Ammon Road, then turn south toward City Hall. It’s a short route from the shopping district into the heart of town."
    ],
    [
      "Toward the hills",
      "Continue east on Sunnyside Road to see the valley from higher ground. On the return trip, look west for a sense of how Ammon and Idaho Falls fit together."
    ]
  ],
  [
    "Blackfoot",
    "4286",
    "Discover Blackfoot homes and land between Idaho Falls and Pocatello, with stops along the old rail corridor and the trails at Jensen Grove.",
    "From railroad depot to potato museum",
    "In 1913, the Oregon Short Line Railroad finished a gray stone depot on Northwest Main Street. Passengers and freight once moved through the station. Years later, local growers, industry leaders and public officials found a second use for it. Today the Idaho Potato Museum tells the story of the crop that helped put Blackfoot on the map.",
    "Read the depot’s story",
    "https://www.idahopotatomuseum.com/the-idahos-world-potato-exposition/the-idahos-world-potato-exposition/",
    [
      "Northwest Main",
      "Look for the giant baked potato outside the old station at 130 NW Main. From there, follow the tracks on the downtown street map to see how the railroad shaped the blocks."
    ],
    [
      "Jensen Grove",
      "Start at the pond at Jensen Grove Park on the south end of the Blackfoot Greenbelt. Follow the path north to explore beyond the waterfront."
    ],
    [
      "Fair week",
      "The Eastern Idaho State Fair brings a different pace to the streets around the fairgrounds on Park Street. Visit during fair week for a taste of that annual tradition."
    ],
    [
      "Two directions on I-15",
      "Blackfoot sits between Idaho Falls to the north and Pocatello to the south. Compare the drive from downtown and Jensen Grove to your usual interstate entrance."
    ]
  ]
];
for(const [city,id,intro,question,body,label,source,...cards] of data){
const slug=city.toLowerCase().replaceAll(' ','-');
const title=city+', ID Homes for Sale | Stimpson Realty';
const search='https://search.stimpsonrealty.com/idx/results/listings?idxID=b370&amp;ccz=city&amp;city%5B%5D='+id+'&amp;srt=newest&amp;pt=';
const html=template.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
.replace(/<meta (?:name="description"|property="og:description") content="[^"]*">/g,m=>m.replace(/content="[^"]*"/,'content="'+intro+'"'))
.replace(/<meta property="og:title"[^>]+>/,'<meta property="og:title" content="'+title+'">')
.replaceAll('https://stimpsonrealty.com/buy"','https://stimpsonrealty.com/'+slug+'"')
.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>')
.replace(/<main>[\s\S]*?<\/main>/,()=>`<main>
<section class="page-hero"><div class="eyebrow">EAST IDAHO REAL ESTATE</div>
<h1 class="buy-hero-title"><span class="buy-line buy-line-white">${city}, ID</span><span class="buy-line buy-line-gold">Homes for sale</span></h1>
<p>${intro}</p><div class="actions"><a class="btn gold" href="${search}1">Search ${city} homes</a><a class="btn ghost" href="${search}4">Browse land</a></div></section>
<section class="content buy-intro"><div class="eyebrow">LOCAL HISTORY</div><h2>${question}</h2>
<p class="lead">${body} <a href="${source}">${label} →</a></p>
<div class="buy-process">${cards.map(([name,copy],i)=>'<div class="process-card"><span>0'+(i+1)+'</span><h3>'+name+'</h3><p>'+copy+'</p></div>').join('')}</div>
<div class="actions"><a class="btn gold" href="/guide">Get the buyer’s guide</a><a class="btn" href="/sell#valuation">What’s my home worth?</a></div></section>
<section class="cta-band"><h2>Have a question about a property in ${city}?</h2><a class="btn" href="/contact">Let’s Talk</a></section></main>`);
if(!html.includes('noindex')||!html.includes(search+'1')||html.includes('A better home'))throw Error(slug);
save(slug,html);
}

const topics=[
['east-idaho-land','Residential land','Compare lots in East Idaho','Bring the same floor plan to each parcel. Compare the cost of getting from the road to the front door before ranking lots by asking price.',4,[
['Sketch the usable area','Ask for a survey and utility easements. Mark the house, driveway, any required setbacks and a future shop. Have the local planning office review your intended use.'],
['Locate service points','Ask each provider where service actually ends. Measure from that point to your proposed building and request a written extension estimate.'],
['Check access in winter','Who maintains the approach after a storm? Ask for the road agreement and walk the route a plow would take. Mark where the snow can go.'],
['Compare the same scope','Add site preparation, access and utility estimates to each price. A lot listed $15,000 lower with $22,000 more site work would cost $7,000 more before construction.']]],
['east-idaho-homes-with-shops','Homes with shops','Will your equipment fit?','Start with residential listings in your preferred East Idaho city. Send Zach the dimensions of your longest trailer and tallest vehicle to narrow the list to properties worth touring.',1,[
['Measure the opening','Measure the clear height under the fully raised door and the width between the tracks. Include roof racks, antennas and any equipment mounted above the cab.'],
['Walk the approach','Sketch the turn from the street with the trailer attached. Check the gate, fence corners, slope and room to straighten out before backing in.'],
['Check the working space','Subtract shelving, workbenches and stairs from the interior dimensions. A 28-foot bay with a 3-foot bench leaves only 25 feet before allowing room to walk.'],
['Confirm the intended use','List your tools and heating needs for an electrician. Ask the relevant city or county and any association about the specific work you plan to do.']]]
];
for(const [slug,name,question,intro,type,cards] of topics){
 const title=name+' in East Idaho | Stimpson Realty';
 const links=data.map(([city,id])=>'<div class="process-card"><h3>'+city+'</h3><p><a href="https://search.stimpsonrealty.com/idx/results/listings?idxID=b370&amp;ccz=city&amp;city%5B%5D='+id+'&amp;srt=newest&amp;pt='+type+'">Browse '+(type===4?'residential land':'all homes')+' →</a></p><p><a href="/'+city.toLowerCase().replaceAll(' ','-')+'">Read the city guide →</a></p></div>').join('');
 const main='<main><section class="page-hero"><div class="eyebrow">EAST IDAHO BUYER GUIDE</div><h1 class="buy-hero-title">'+name+'</h1><p>'+intro+'</p><div class="actions"><a class="btn gold" href="#cities">Browse by city</a><a class="btn ghost" href="/contact">Ask Zach</a></div></section><section class="content buy-intro"><h2>'+question+'</h2><div class="buy-process">'+cards.map(([h,p],i)=>'<div class="process-card"><span>0'+(i+1)+'</span><h3>'+h+'</h3><p>'+p+'</p></div>').join('')+'</div></section><section id="cities" class="content buy-intro"><h2>Search by city</h2><p class="lead">'+(type===4?'These searches include residential land. Confirm buildability for each parcel.':'These searches include all homes. Check listing details for a shop or request a tailored search.')+'</p><div class="buy-process">'+links+'</div></section><section class="cta-band"><h2>Have a property in mind?</h2><a class="btn" href="/contact">Send Zach the address</a></section></main>';
 const html=template.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>').replace(/<meta (?:name="description"|property="og:description") content="[^"]*">/g,m=>m.replace(/content="[^"]*"/,'content="'+intro+'"')).replace(/<meta property="og:title"[^>]+>/,'<meta property="og:title" content="'+title+'">').replaceAll('https://stimpsonrealty.com/buy"','https://stimpsonrealty.com/'+slug+'"').replace('</head>','<meta name="robots" content="noindex,nofollow"></head>').replace(/<main>[\s\S]*?<\/main>/,()=>main);
 if(!html.includes(links)||!html.includes('noindex,nofollow'))throw Error(slug);
 save(slug,html);
}
// Add links after constructing all seven guide pages.
const resourceFile='site/resources.html';
const resource=fs.readFileSync(resourceFile,'utf8');
const marker='<section class="v6-section light reveal sr-market-light">';
const guideLink=(slug,label)=>'<a class="v6-btn" href="/'+slug+'">'+label+' →</a>';
const cityLinks=data.map(([city])=>guideLink(city.toLowerCase().replaceAll(' ','-'),city));
const topicLinks=topics.map(([slug,name])=>guideLink(slug,name==='Residential land'?'Residential Land':'Homes With Shops'));
const directory='<section class="v6-section light" aria-labelledby="local-guides"><div class="v6-kicker">EAST IDAHO</div><h2 class="v6-title" id="local-guides">Explore local real estate guides</h2><p class="v6-copy">Explore five towns, browse local listings and see what to look for when buying land or a home with a shop.</p><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px">'+cityLinks.concat(topicLinks).join('')+'</div></section>';
if(!resource.includes(marker)) throw Error('Missing resources directory placement');
if(!resource.includes('id="local-guides"')) fs.writeFileSync(resourceFile,resource.replace(marker,directory+marker));
if(production){
 const file='site/sitemap.xml';
 const xml=fs.readFileSync(file,'utf8');
 const entries=published.map(url=>'<url><loc>'+url+'</loc></url>').join('\n');
 const updated=xml.replace('</urlset>',entries+'\n</urlset>');
 if(published.length!==7 || new Set(updated.match(/<loc>[^<]+/g)).size!==18) throw Error('Incomplete sitemap');
 fs.writeFileSync(file,updated);
}
}
