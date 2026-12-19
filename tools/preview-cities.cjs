// Publish approved guides only on production. Previews remain noindex.
const production=process.env.CONTEXT==='production';
if(production || process.env.CONTEXT==='deploy-preview'){
const fs=require("node:fs");
const published=[];
function save(slug,html){
 const schema={'@context':'https://schema.org','@type':'WebPage',url:'https://stimpsonrealty.com/'+slug,
 name:html.match(/<title>(.*?)<\/title>/)[1],description:html.match(/<meta name="description" content="([^"]+)"/)[1],
 isPartOf:{'@type':'WebSite',name:'Stimpson Realty',url:'https://stimpsonrealty.com/'}};
 html=html.replace('</head>',()=>'<script type="application/ld+json">'+JSON.stringify(schema)+'</script></head>');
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

// Keep IDs in sync with the city options in IDX advanced search.
const moreCities=[
  [
    "Shelley",
    "42566",
    "Compare homes along Shelley’s State Street corridor with acreages between town and the Snake River south of Idaho Falls.",
    "Follow the potato harvest",
    "John F. Shelley needed a railroad stop to bring supplies to this stretch of Bingham County. The region’s farm economy still takes center stage each September when Spud Day brings the harvest into town.",
    "Explore the history",
    "https://www.binghamid.gov/media/Departments/EmergencyManagement/Bingham%20AHMP%20Risk%20Assessment%205-25-21.pdf#page=110",
    [
      "State Street",
      "Drive the length of the business district before turning onto the residential blocks. Listen for through traffic from the backyard."
    ],
    [
      "Spud Day",
      "Walk the parade route during the celebration to see how downtown serves as a gathering place."
    ],
    [
      "West toward the river",
      "Trace the road from a rural listing to the nearest river crossing before planning a commute across the Snake."
    ],
    [
      "Two ways north",
      "Compare the trip toward Idaho Falls on US 91 with the drive to the interstate from the same driveway."
    ]
  ],
  [
    "Sugar City",
    "45120",
    "Explore homes near Sugar City’s Center Street and compare the short trip south to Rexburg with routes toward St. Anthony.",
    "A town laid out around sugar beets",
    "A sugar factory built in 1904 shaped the town plan. The plant occupied the northeast corner, businesses lined Center Street and the planners reserved central ground for community buildings and a park.",
    "Explore the history",
    "https://sugarcityidaho.gov/history/",
    [
      "Center Street",
      "Start in the old business district and count the blocks from each home to the center of town."
    ],
    [
      "The factory corner",
      "Head northeast to get a sense of how close the fields were to the original town plan."
    ],
    [
      "Toward Rexburg",
      "Drive south on the local road and compare it with US 20 at the hour you normally leave."
    ],
    [
      "The field edge",
      "At the edge of town, look across the back fence and ask whether adjoining fields are part of a proposed subdivision."
    ]
  ],
  [
    "St. Anthony",
    "40784",
    "Explore homes on either side of the Henrys Fork in St. Anthony and compare river access with a daily drive to Rexburg.",
    "When the crossing was Moon Corner",
    "C. H. Moon established his home here in 1890. The spot became known as Moon Corner. Today the Henrys Fork still gives buyers a useful way to divide a search into two very different routes through town.",
    "Explore the history",
    "https://stanthonychamber.com/history",
    [
      "The bridge",
      "Walk Bridge Street across the river and note which errands would require a crossing from each address."
    ],
    [
      "Along the Henrys Fork",
      "Locate the nearest public access on foot. A view from a deck tells you little about how to reach the water."
    ],
    [
      "Toward the dunes",
      "If you tow out to the St. Anthony Sand Dunes, drive the route from the house and check the tightest turn."
    ],
    [
      "South to Rexburg",
      "Time the drive to US 20 from both banks before narrowing your search to one side."
    ]
  ],
  [
    "Pocatello",
    "37157",
    "Compare Pocatello homes near historic downtown, Idaho State University and the hillsides above the Portneuf Valley.",
    "The railroad and the Portneuf Valley",
    "Rail traffic through the Fort Hall Reservation helped shape Pocatello, named for a Shoshone leader. The rail yards remain a prominent landmark. Two houses a few blocks apart on a map can use different crossings to reach the same destination.",
    "Explore the history",
    "https://pocatello.gov/463/History",
    [
      "Historic downtown",
      "Start at the depot area and walk the blocks along Main Street to see the relationship between storefronts and older homes."
    ],
    [
      "Campus routes",
      "Try the walk to Idaho State University from the actual front door, including the uphill trip."
    ],
    [
      "The rail corridor",
      "Check which crossing gets you to work. Visit again with the windows open to hear passing trains."
    ],
    [
      "Hillside streets",
      "Drive into the garage from both directions. Notice the grade where the driveway meets the street and where winter shade falls."
    ]
  ],
  [
    "Island Park",
    "22832",
    "Search Island Park cabins and homes along US 20, from the country near Harriman State Park to the roads around Island Park Reservoir.",
    "From Railroad Ranch to Harriman",
    "In the late 1800s, ranching and railroad interests came together on the land now associated with Harriman State Park. The old Railroad Ranch buildings give a glimpse of Island Park before its present mix of cabins and recreation routes.",
    "Explore the history",
    "https://parksandrecreation.idaho.gov/state-park/harriman-state-park/",
    [
      "Railroad Ranch",
      "Start at Harriman and trace your route back to the cabin. Compare the highway miles with the final stretch on side roads."
    ],
    [
      "Reservoir access",
      "Find the launch you would actually use. Time the trip with a trailer in mind, including parking and turnaround space."
    ],
    [
      "Winter arrival",
      "Ask who clears the last stretch from US 20 and where vehicles stay if the road becomes a snow route."
    ],
    [
      "A cabin in two seasons",
      "Request photos of the driveway after a storm and again during spring runoff. Look for snow storage beside the entrance."
    ]
  ],
  [
    "Iona",
    "22679",
    "Compare Iona homes near the original town center with newer streets on the way toward Ammon and Idaho Falls.",
    "The settlement northeast of Idaho Falls",
    "Iona’s city history dates the first settlement here to 1883, seven years before Idaho statehood. Start on Main Street and work outward to see where long-established blocks meet newer building sites.",
    "Explore the history",
    "https://www.cityofiona.org/welcome/main-street/",
    [
      "Main Street",
      "Walk from the center toward the home and notice where sidewalks and street widths change."
    ],
    [
      "Iona Road",
      "Drive west toward Idaho Falls at your normal departure time and check the return trip separately."
    ],
    [
      "South to Ammon",
      "Plot errands along the Ammon Road corridor. A home closer to the city center may still mean a longer trip south."
    ],
    [
      "Eastern views",
      "Look toward the foothills from the living room and check the lots between the window and the horizon."
    ]
  ],
  [
    "Ucon",
    "47331",
    "Search Ucon homes between Idaho Falls and Rigby, with a closer look at the rail corridor and the routes to US 20.",
    "A stop on the line north",
    "Ucon was on the railroad route from Idaho Falls toward St. Anthony. A branch also connected Ucon and Menan. That older transportation network gives buyers a useful starting point for understanding the town’s layout.",
    "Explore the history",
    "https://utahrails.net/pdf/UP-Idaho-Division_1871-1981.pdf#page=6",
    [
      "The rail line",
      "Mark the nearest crossing from the listing. Visit the yard at different hours if railroad noise matters to you."
    ],
    [
      "US 20 access",
      "Try both directions at the interchange. Compare your commute south to Idaho Falls with the return north."
    ],
    [
      "Toward Menan",
      "Trace the westbound roads on a map before touring acreage. Check which roads continue through to your destination."
    ],
    [
      "The town edge",
      "Compare a house in the street grid with one on a county road. Walk the full frontage and locate every vehicle entrance."
    ]
  ],
  [
    "Ririe",
    "39490",
    "Compare Ririe homes in town with rural parcels on the routes to the South Fork and Ririe Reservoir.",
    "How David Ririe helped bring the railroad",
    "Farmers needed a way to move crops to buyers. David Ririe worked with the Oregon Short Line and local landowners to secure a route for tracks. His name stayed with the community that grew around the line.",
    "Explore the history",
    "https://museumofidaho.org/origins-of-idaho-place-names/",
    [
      "Downtown blocks",
      "Start on Main Street and turn onto a side street to compare the older lots and rear access."
    ],
    [
      "Reservoir trips",
      "Map the drive to the boat ramp you use. The nearest point on the shoreline may be far from the entrance."
    ],
    [
      "South Fork mornings",
      "Pick a public river access and drive there from the property before assuming a short trip to fish."
    ],
    [
      "County lines",
      "Ririe reaches across Jefferson and Bonneville counties. Match the parcel number to the county before looking up property records."
    ]
  ],
  [
    "Roberts",
    "39680",
    "Explore Roberts homes near I-15 and compare rural properties between the Snake River and Market Lake.",
    "Before Roberts was Roberts",
    "Early travelers knew the area as Market Lake. Jefferson County’s history ties that name to the abundance of game. The old name lives on just outside town at the wildlife management area.",
    "Explore the history",
    "https://www.jcgov.us/DocumentCenter/View/2916/Jefferson-County-Comprehensive-Plan-PDF#page=7",
    [
      "Market Lake",
      "Follow the public approach north of town and look back at the land between the wetland and the homes you toured."
    ],
    [
      "Interstate access",
      "Time the trip to I-15 south toward Idaho Falls, including any local crossings between the house and the ramp."
    ],
    [
      "Across the river",
      "If you travel toward Rigby, drive the river crossing from each property before comparing mileage."
    ],
    [
      "Field approaches",
      "Look for shared farm entrances along rural frontage and ask which drive serves the house during harvest."
    ]
  ],
  [
    "Menan",
    "29667",
    "Explore Menan homes and acreage near the Menan Buttes and compare routes east to Rigby and south toward Idaho Falls.",
    "The name on the post office",
    "The local historical marker records an 1885 post office and the change from Cedar Butte to Menan. The buttes still make a useful landmark when you are getting oriented among the farm roads.",
    "Explore the history",
    "https://www.hmdb.org/m.asp?m=108994",
    [
      "North Menan Butte",
      "Find the public trailhead on a map. Compare the drive to the trail with the view of the butte from the property."
    ],
    [
      "Toward Lewisville",
      "Drive the local roads between the two towns and note where the road grid changes direction."
    ],
    [
      "River crossings",
      "Trace your route toward Roberts or Idaho Falls. Mark a second crossing before deciding which side of the river works best."
    ],
    [
      "Pasture boundaries",
      "Walk the proposed pasture with a parcel map. Identify canals and lanes that divide usable ground into smaller pieces."
    ]
  ],
  [
    "Lewisville",
    "26300",
    "Compare Lewisville village lots and acreage west of Rigby with a driving loop through nearby Menan.",
    "A marker on 3450 East",
    "A Daughters of Utah Pioneers marker at 474 North 3450 East commemorates Lewisville’s early community. Use it as a starting point to explore the original settlement and the farm country around it.",
    "Explore the history",
    "https://jacobbarlow.com/2023/03/22/lewisville/",
    [
      "The marker",
      "Start on 3450 East and look at how homes sit in relation to the street, then compare the setbacks on surrounding farms."
    ],
    [
      "East to Rigby",
      "Drive to your most frequent stop in Rigby. Include the turn onto the highway if you continue to Rexburg."
    ],
    [
      "A Menan loop",
      "Tour a second property toward Menan on the same day. Compare road frontage and the distance between driveways."
    ],
    [
      "Working ground",
      "Ask the seller to point out field lanes and irrigation crossings on a map before laying out a shop or paddock."
    ]
  ],
  [
    "Swan Valley",
    "45504",
    "Compare Swan Valley homes near the South Fork with properties along the roads toward Victor and Palisades Reservoir.",
    "Crossing the South Fork by ferry",
    "Idaho’s inventory of Snake River ferries documents the Swan Valley crossing in the 1890s. The river still shapes travel here. Start with the bank you need to reach and work back to a property’s driveway.",
    "Explore the history",
    "https://apps.itd.idaho.gov/apps/env/cultural/ENV_SnakeRiverFerries2017.pdf#page=17",
    [
      "The highway junction",
      "Start where US 26 meets the road to Victor. Compare the drive in both directions from each home."
    ],
    [
      "Pine Creek Pass",
      "If you travel to Teton Valley, include the pass in your test drive and plan for changes in winter conditions."
    ],
    [
      "South Fork access",
      "Identify a public launch and a takeout. For a float trip, time the shuttle as well as the drive to the water."
    ],
    [
      "Toward Palisades",
      "Follow US 26 toward the reservoir and compare afternoon light on opposite slopes before choosing a view lot."
    ]
  ],
  [
    "Arco",
    "1486",
    "Browse Arco houses and land at the edge of the Lost River Range, with routes toward Mackay and Idaho Falls.",
    "From a stage junction to Arco",
    "The original settlement, once known as Root Hog, stood south of today’s town at the meeting of two stage routes. Modern travelers still make a choice here between the Lost River Valley and the highway east across the plain.",
    "Explore the history",
    "https://commerce.idaho.gov/wp-content/uploads/2016/06/14_LRED-Rpt.-3.pdf#page=27",
    [
      "Number Hill",
      "Use the painted numbers on the hillside to orient yourself as you compare views from different blocks."
    ],
    [
      "North toward Mackay",
      "Drive north on US 93 to compare the town grid with properties that open onto the valley."
    ],
    [
      "Across the plain",
      "For a commute east, time the trip to your actual work entrance. A turnoff on the highway may be only part of the drive."
    ],
    [
      "West of town",
      "Follow the road toward Craters of the Moon and compare the distance back to groceries and other routine stops."
    ]
  ]
];
const articles=[
  [
    "east-idaho-homes-with-acreage",
    "East Idaho homes with acreage",
    "How many acres can you actually use?",
    "A five-acre listing can leave less room for a horse, shop or garden than a smaller parcel. Compare the land you can reach and use from the house.",
    "Draw the footprint",
    "Start with a scaled parcel map. Shade the house, drive, ditches and any recorded access corridors. Label the remaining pieces by width and length.",
    "Count connected ground",
    "A narrow strip across a canal might add an acre on paper. Locate the crossing and measure it against your widest equipment.",
    "Plan a working loop",
    "Walk from the barn to the water source and back to the gate. Repeat the route you would take with a loaded trailer.",
    "Compare two parcels",
    "On five acres, a one-acre homesite and two acres beyond a ditch leave two connected acres on the house side. Ask the seller to show how the far side is reached.",
    "Homes on 1+ acre",
    "acres=1",
    "menan",
    "lewisville"
  ],
  [
    "idaho-falls-new-construction",
    "New construction in Idaho Falls",
    "What does the finished home include?",
    "Take a builder’s base price and a finished Idaho Falls listing on the same tour. Compare what you can use on move-in day.",
    "Match the floor plans",
    "Compare finished space on each level. A basement drawn with future bedrooms can look identical to a finished one on a small listing image.",
    "Step outside",
    "Walk from the curb to the back fence. Mark where the included driveway, grading, sod and sprinklers end on the lot drawing.",
    "Price the model",
    "Ask for a list of the model’s upgrades and highlight the ones you want. Request a second price for the same plan on your chosen lot.",
    "Set a move date",
    "Ask which milestones remain before occupancy and when a walkthrough can happen. Keep a separate list of landscaping or exterior work due later.",
    "All Idaho Falls homes",
    "city=22399",
    "idaho-falls",
    "ammon"
  ],
  [
    "east-idaho-horse-properties",
    "East Idaho horse properties",
    "Could you feed, load and turn around here?",
    "Tour East Idaho horse properties in the order you would do morning chores. Start at the feed room and finish at the trailer gate.",
    "Map the turnout",
    "Ask which areas the seller actually uses for horses. Trace the perimeter and note gaps, low spots and gates between pens.",
    "Walk the water route",
    "Locate the winter water source for each pen. Ask how the seller handles a frozen line and where a second supply could go.",
    "Try the trailer path",
    "Measure from the road to the gate and from the gate to the barn. Draw the turn with your truck and longest trailer connected.",
    "Check the paperwork",
    "Request the recorded restrictions and ask the county about your intended animal count and use. Confirm boarding separately if that is part of the plan.",
    "Horse facilities",
    "a_exteriorFeatures%5B%5D=Horse%20Facilities",
    "rigby",
    "shelley"
  ],
  [
    "east-idaho-rv-parking",
    "East Idaho homes with RV parking",
    "Can the rig make the turn?",
    "A listing photo can show an empty pad without showing the fence opposite the gate. Bring your rig’s dimensions on every tour.",
    "Measure the full length",
    "Include the hitch, spare tire and rear rack. A 32-foot trailer with a 3-foot tongue needs at least 35 feet before leaving any walking room.",
    "Check the swing",
    "Measure the street and the driveway apron. Look for parked cars, mailboxes and opposite curbs that limit the angle of approach.",
    "Look overhead",
    "Check roof accessories against eaves, branches and overhead obstructions along the whole route. Leave clearance for changes in grade.",
    "Picture winter storage",
    "Mark where the snow comes off the roof and where the plow leaves a berm. Review any seasonal parking restrictions before choosing a side yard.",
    "RV parking area",
    "a_exteriorFeatures%5B%5D=Rv%20Parking%20Area",
    "iona",
    "ucon"
  ],
  [
    "east-idaho-investment-properties",
    "East Idaho investment properties",
    "What can you verify unit by unit?",
    "Compare East Idaho duplexes and small multifamily properties with a walkthrough sheet for each unit and a separate list for shared spaces.",
    "Match the doors",
    "Number each entrance on a sketch. Match it to the listing, floor plan and redacted rent roll so you can flag missing or combined spaces.",
    "Trace shared systems",
    "Ask which units share heating, water, laundry or parking. Record whose name is on each service agreement.",
    "Build a repair calendar",
    "List installation dates for roofs, water heaters and furnaces. Ask for the last service record and a local replacement quote for the oldest item.",
    "Separate actuals from estimates",
    "Keep signed rent amounts in one column and advertised projections in another. Ask about vacancies, concessions and what each lease includes.",
    "Multifamily listings",
    "pt=2",
    "rexburg",
    "pocatello"
  ],
  [
    "idaho-falls-homes-under-350000",
    "Idaho Falls homes under $350,000",
    "Where would you compromise first?",
    "Start with a price ceiling of $349,999 in Idaho Falls. Compare the space you can use now with work you would need to do before moving in.",
    "Rank rooms by use",
    "List three activities that need dedicated space. Mark them on the floor plan before counting how many extra rooms the house has.",
    "Walk the first weekend",
    "Picture unloading the moving truck. Check entrances, stair turns, appliance spaces and whether the largest furniture fits.",
    "Separate urgent work",
    "Make two lists after the showing. Put work needed before move-in on one and cosmetic projects that can wait on the other.",
    "Widen one variable",
    "Keep the same ceiling and try a smaller footprint or another part of town. Change one filter at a time so you know what opened up the search.",
    "Under $350,000",
    "city=22399&hp=349999",
    "idaho-falls",
    "shelley"
  ],
  [
    "east-idaho-luxury-homes",
    "East Idaho luxury homes",
    "Which custom features matter every day?",
    "Compare upper-price East Idaho homes by how the rooms, site and custom systems work together. The search starts at $1 million as a browsing filter.",
    "Walk a full day",
    "Follow the route from the garage through the kitchen to the main living area. Repeat it with guests in mind and look for bottlenecks.",
    "Check the view twice",
    "Tour once in daylight and again near dusk. Look at glare, exterior lighting and the position of adjacent building sites.",
    "Document the systems",
    "Request the installer and service history for custom heating zones, automated shades, gates and sound systems. Ask how controls transfer.",
    "Find a useful comparison",
    "Ask for recent sales with similar land and finish quality. Compare the main home, detached buildings and site improvements separately.",
    "Homes from $1 million",
    "lp=1000000",
    "ammon",
    "island-park"
  ],
  [
    "east-idaho-waterfront",
    "East Idaho waterfront property",
    "Where does the property meet the water?",
    "Compare a river view in Swan Valley with reservoir access in Island Park. Start by locating the boundary, the path and the nearest public launch.",
    "Trace the parcel",
    "Bring a survey to the showing. Mark the house, bank and any strip between them. Ask who owns the intervening land.",
    "Walk to the edge",
    "Time the trip from the back door with fishing gear in mind. Note stairs, steep slopes and stretches where access depends on another parcel.",
    "Ask for seasonal photos",
    "Compare spring and late-summer images taken from the same spot. Look for changes in the bank, exposed ground and water level.",
    "Verify access separately",
    "Ask for documents covering paths, docks and shared launches. Identify the managing agency and confirm permitted uses before relying on them.",
    "All Swan Valley homes",
    "city=45504",
    "swan-valley",
    "island-park"
  ],
  [
    "east-idaho-cabins",
    "East Idaho cabins",
    "How will you get in after a storm?",
    "For an Island Park cabin or a retreat near Palisades, plan the first night of a winter visit before falling in love with the deck.",
    "Draw the last mile",
    "Mark the end of public plowing, the cabin turnoff and any parking area. Ask for the most recent winter road agreement.",
    "Plan a late arrival",
    "Ask who can check heat and water before you arrive. Walk the path from a loaded vehicle to the entry with snow storage in mind.",
    "Count gear spaces",
    "Measure the covered area for sleds and the indoor space for drying boots and coats. Check trailer turnaround before touring bedrooms.",
    "Walk the shutdown",
    "Ask the seller to demonstrate the departure routine. Record where water shuts off, which rooms stay heated and who checks the cabin between trips.",
    "All Island Park homes",
    "city=22832",
    "island-park",
    "swan-valley"
  ],
  [
    "east-idaho-homes-with-suites",
    "East Idaho homes with separate suites",
    "How independent is the second space?",
    "Compare homes advertised with a mother-in-law suite, guest quarters or a second kitchen. Draw the routes that occupants would use every day.",
    "Find the entrance",
    "Start at the parking space and walk to the suite. Count steps and shared hallways and note whether the route crosses a private room.",
    "Follow the daily routine",
    "Locate laundry, storage, cooking space and the nearest bathroom. Note which rooms require going through the main house.",
    "Test sound and privacy",
    "With permission, have someone speak upstairs while you stand in the suite. Check sightlines between windows, patios and paths.",
    "Verify the intended use",
    "Request plans and permits. Ask the local planning department whether the space is approved for your intended use, especially if you plan to rent it.",
    "All East Idaho homes",
    "pt=1",
    "idaho-falls",
    "pocatello"
  ],
  [
    "east-idaho-farms-and-ranches",
    "East Idaho farms and ranches",
    "What goes with the ground?",
    "Tour East Idaho ranch listings with two maps. Use one for land and access and the other for improvements and the route equipment takes between them.",
    "Break down the acres",
    "Ask for separate figures for irrigated ground, dry pasture, yards and other areas. Match each figure to a boundary on the map.",
    "Trace water delivery",
    "Have the operator show you the diversion, pump and final delivery point. Request records for the specific parcels and equipment involved.",
    "Drive the equipment route",
    "Measure gates and turns between fields. Identify crossings that depend on a neighbor and ask for the agreements that document access.",
    "Inventory improvements",
    "List corrals, panels, pumps, pivots and portable buildings. Ask the seller to identify leased items and confirm what is included in writing.",
    "Ranch listings",
    "pt=5",
    "arco",
    "roberts"
  ],
  [
    "cost-of-living-idaho-falls",
    "Cost of living in Idaho Falls",
    "What would your own month cost here?",
    "Build a monthly comparison for two Idaho Falls addresses using real bills and the routes you drive. Start with the parts of your routine that would change.",
    "Pick the same month",
    "Collect the same twelve months of heating and electric costs for both houses. Divide each total by twelve and keep the highest winter month visible.",
    "Map weekly miles",
    "Add the round trips you make every week. An extra 10 miles per workday across 20 workdays adds 200 miles a month before weekend errands.",
    "Check what is included",
    "Compare written quotes for internet, trash and any association services. Cross out items already included elsewhere so you count them once.",
    "Compare two totals",
    "Keep recurring expenses and one-time moving costs separate. Put your present address in a third column to see where the biggest change comes from.",
    "Compare Idaho Falls homes",
    "idaho-falls",
    "moving-to-idaho-falls"
  ],
  [
    "moving-to-idaho-falls",
    "Moving to Idaho Falls",
    "What can you learn in one scouting trip?",
    "Use a morning commute, a midday walk and an evening return to compare Idaho Falls addresses on both sides of the Snake River.",
    "Before you arrive",
    "Pin work, groceries and two places you expect to visit weekly. Pick one home on each side of the river and save the routes offline.",
    "Morning crossings",
    "Try Broadway and Pancheri during the hour you expect to travel. Record the time from driveway to parking space for each route.",
    "Midday on foot",
    "Start at the home and walk to the nearest stop you care about. Note crossings, gaps in sidewalks and where you would park in winter.",
    "After dark",
    "Return by your usual route. Check visibility at the driveway, street lighting and noise from the rooms where you would spend the evening.",
    "Explore Idaho Falls",
    "idaho-falls",
    "cost-of-living-idaho-falls"
  ],
  [
    "idaho-falls-home-value",
    "What is my Idaho Falls home worth?",
    "Which nearby sales tell the right story?",
    "Prepare for a home valuation with recent sales, a list of improvements and a clear breakdown of finished space in your Idaho Falls home.",
    "Start close to home",
    "Look for closed sales near your property. Mark major roads, the river and changes in lot size that could make a nearby sale a poor comparison.",
    "Split the square footage",
    "Separate above-grade rooms, finished basement space and unfinished areas. A single total can hide important differences between two houses.",
    "Document changes",
    "Gather dates and receipts for roofing, heating, kitchens and additions. Include a photo of the garage or shop with dimensions.",
    "Ask for a range",
    "Ask Zach which sale best supports each end of the range and why. Look for differences in condition and concessions before picking a list price.",
    "Request a valuation",
    "sell#valuation",
    "selling-a-home-in-idaho"
  ],
  [
    "selling-a-home-in-idaho",
    "Selling a home in Idaho",
    "What should happen before photos?",
    "Work backward from your move date to plan repairs, photography, showings and the handoff of an East Idaho home.",
    "Set two dates",
    "Mark the first day you can show the house and the last day you need possession. Flag any overlap with another purchase or a lease.",
    "Gather the records",
    "Collect repair receipts, warranties, permits and association documents. For acreage, add maps of irrigation equipment and shared drives.",
    "Prepare the photo route",
    "Walk from the street to the entry, through the main rooms and out to detached buildings. Move stored items that block important features.",
    "Compare offers consistently",
    "Put price, requested credits, contingencies, closing and possession dates on one sheet. Ask your agent to explain anything that changes your move plan.",
    "Plan my sale",
    "sell",
    "when-to-sell-east-idaho"
  ],
  [
    "first-time-homebuyer-idaho",
    "First-time homebuyers in Idaho",
    "What should you bring to a lender meeting?",
    "Use this checklist to compare Idaho homebuyer programs and prepare for a first purchase before you start touring East Idaho homes.",
    "Describe the purchase",
    "Bring your target town, price range, property type and timing. Ask which options are available for that combination today.",
    "Ask about assistance",
    "Review Idaho Housing’s current guidance. Ask a participating lender about eligibility, education, repayment and what happens when you sell or refinance.",
    "Compare written estimates",
    "Request estimates for the same property and date, with and without assistance. Highlight cash due at closing and ongoing payments separately.",
    "Prepare for touring",
    "Make a short list of features you cannot change later. Use the buyer’s guide to track questions about inspections and the steps after an offer.",
    "Get the buyer’s guide",
    "guide",
    "financing"
  ],
  [
    "idaho-falls-vs-rexburg",
    "Idaho Falls vs. Rexburg",
    "Which trip will you make more often?",
    "Compare an Idaho Falls address near the Snake River with a Rexburg address near campus using the same weekly routine and home criteria.",
    "Choose a pair",
    "Match two listings on usable bedrooms, garage space and condition. Save each listing so you can compare the same features after touring.",
    "Try the corridor",
    "Drive US 20 between the two homes. Count the trips you would make each week in each direction, including evening commitments.",
    "Walk both centers",
    "Compare the Idaho Falls River Walk and nearby blocks with Main Street and the climb toward campus in Rexburg. Time the walk from parking.",
    "Add a middle option",
    "If your week is split between cities, repeat the experiment with a Rigby home. Check the actual drive to each destination before ranking the three.",
    "Explore Idaho Falls",
    "idaho-falls",
    "rexburg"
  ],
  [
    "when-to-sell-east-idaho",
    "When to sell in East Idaho",
    "What would waiting a month change?",
    "Compare listing now with a later launch using competing homes, recent sales and the time you need to prepare the property.",
    "Define the competition",
    "Choose homes in the same town with a similar price, condition and lot size. For a shop property, compare door height and access as well.",
    "Track changes",
    "Save today’s list and revisit it in a week. Mark new listings, price reductions and homes that went pending. Ask about listings that disappeared.",
    "Compare seasonal photos",
    "A green pasture and a cleared winter driveway answer different buyer questions. Gather dated photos of features that are hard to see this season.",
    "Choose a launch window",
    "Write down what an extra month would let you finish and what might delay the move. Compare that list with current competition before scheduling photos.",
    "Discuss timing",
    "contact",
    "idaho-falls-home-value"
  ],
  [
    "building-vs-buying-east-idaho",
    "Building vs. buying in East Idaho",
    "What would each option look like on move-in day?",
    "Compare a finished home, a builder’s plan and a vacant lot in East Idaho using one written list of rooms, site work and timing.",
    "Use a common plan",
    "Pick a target layout, garage depth and finished basement area. Mark what each option delivers before any future projects.",
    "Follow the driveway",
    "For a lot, trace access from the road to the garage and request estimates for grading and service extensions. For an existing house, note repairs along the same path.",
    "Compare the yard",
    "List fencing, topsoil, sprinklers and a usable patio separately. Ask which are included and which require another contractor.",
    "Put dates on the page",
    "Compare the earliest realistic occupancy dates. Add a separate line for temporary housing and storage if construction runs later than expected.",
    "Explore building lots",
    "east-idaho-land",
    "idaho-falls-new-construction"
  ]
];
const slugFor = city=>city.toLowerCase().replaceAll(' ','-').replace('.','');
const allCities = data.concat(moreCities);
for(const [city,id,intro,question,body,label,source,...cards] of allCities){
const slug=slugFor(city);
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
const labels=new Map([...allCities.map(([city])=>[slugFor(city),city]),...topics,...articles].map(([key,name])=>[key,name]));
labels.set('financing','Financing');
for(const [slug,name,question,intro,...fields] of articles){
 const [action,target,related,other]=fields.slice(8);
 const listing=!!other;
 const title=name+' | Stimpson Realty';
 const query=target.replace(/city=(\d+)/,'ccz=city&city%5B%5D=$1').replaceAll('&','&amp;');
 const href=listing?'https://search.stimpsonrealty.com/idx/results/listings?idxID=b370&amp;srt=newest&amp;'+(query.startsWith('pt=')?'':'pt=1&amp;')+query:'/'+target;
 const cards=[0,2,4,6].map((i,j)=>`<div class="process-card"><span>0${j+1}</span><h3>${fields[i]}</h3><p>${fields[i+1]}</p></div>`).join('');
 const links=[related,other].filter(Boolean).map(key=>{
   if(!labels.has(key))throw Error('Bad related guide '+key);
   return '<a class="btn" href="/'+key+'">'+labels.get(key)+'</a>';
 }).join('');
 const source=slug==='first-time-homebuyer-idaho'?'<p class="lead"><a href="https://www.idahohousing.com/homebuyers/down-payment-closing-cost-assistance/">Idaho Housing assistance programs →</a></p>':'';
 const main=`<main><section class="page-hero"><div class="eyebrow">EAST IDAHO REAL ESTATE</div><h1 class="buy-hero-title">${name}</h1><p>${intro}</p><div class="actions"><a class="btn gold" href="${href}">${action}</a><a class="btn ghost" href="/resources#local-guides">All guides</a></div></section>
 <section class="content buy-intro"><h2>${question}</h2><div class="buy-process">${cards}</div>${source}<div class="actions">${links}</div></section>
 <section class="cta-band"><h2>${listing?'Want a search tailored to your plans?':'Have a question about your next move?'}</h2><a class="btn" href="/contact">Ask Zach</a></section></main>`;
 const html=template.replace(/<title>.*?<\/title>/,'<title>'+title+'</title>').replace(/<meta (?:name="description"|property="og:description") content="[^"]*">/g,m=>m.replace(/content="[^"]*"/,'content="'+intro+'"')).replace(/<meta property="og:title"[^>]+>/,'<meta property="og:title" content="'+title+'">').replaceAll('https://stimpsonrealty.com/buy"','https://stimpsonrealty.com/'+slug+'"').replace('</head>','<meta name="robots" content="noindex,nofollow"></head>').replace(/<main>[\s\S]*?<\/main>/,()=>main);
 save(slug,html);
}

const resourceFile='site/resources.html';
const resource=fs.readFileSync(resourceFile,'utf8');
const marker='<section class="v6-section light reveal sr-market-light">';
const guideLink=(slug,label)=>'<a class="v6-btn" href="/'+slug+'">'+label+' →</a>';
const cityLinks=allCities.map(([city])=>guideLink(slugFor(city),city));
const topicLinks=topics.map(([slug,name])=>guideLink(slug,name==='Residential land'?'Residential Land and Building Lots':'Homes With Shops'));
const group=(heading,links)=>'<h3 style="margin-top:28px">'+heading+'</h3><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:12px">'+links.join('')+'</div>';
const propertyLinks=articles.filter(row=>row.length===16).map(([slug,name])=>guideLink(slug,name));
const adviceLinks=articles.filter(row=>row.length===15).map(([slug,name])=>guideLink(slug,name));
const directory='<section class="v6-section light" aria-labelledby="local-guides"><div class="v6-kicker">EAST IDAHO</div><h2 class="v6-title" id="local-guides">Explore local real estate guides</h2><p class="v6-copy">Choose a town, compare property features or plan your next move.</p>'+group('Town guides',cityLinks)+group('Property searches',topicLinks.concat(propertyLinks))+group('Buying and selling',adviceLinks)+'</section>';
if(!resource.includes(marker)) throw Error('Missing resources directory placement');
if(!resource.includes('id="local-guides"')) fs.writeFileSync(resourceFile,resource.replace(marker,directory+marker));
if(production){
 const file='site/sitemap.xml';
 const xml=fs.readFileSync(file,'utf8');
 const entries=published.map(url=>'<url><loc>'+url+'</loc></url>').join('\n');
 const updated=xml.replace('</urlset>',entries+'\n</urlset>');
 if(published.length!==39 || new Set(updated.match(/<loc>[^<]+/g)).size!==50) throw Error('Incomplete sitemap');
 fs.writeFileSync(file,updated);
}
}
