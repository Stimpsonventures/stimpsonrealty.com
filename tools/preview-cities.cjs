// Review only. Never create these routes on production or branch deploys.
if(process.env.CONTEXT==='deploy-preview'){
const fs=require('node:fs');
const template=fs.readFileSync('site/buy.html','utf8');
const data=[
['Idaho Falls','22399','Compare the cost of owning a home on either side of the city boundary.','Who supplies power to the house?','Idaho Falls Power serves the city limits. When comparing two homes with Idaho Falls mailing addresses, confirm the provider for each property before comparing their utility bills.','Idaho Falls Power','https://www.ifpower.org/about-us/',
['Compare actual usage','Ask for a full year of electric and gas bills. Compare winter usage separately so a low summer bill doesn’t hide the cost of heating a large home.'],
['Walk the garage','If you plan to weld, charge a vehicle or heat a shop, photograph the panel label and outlet locations with permission. Have an electrician price the work before relying on an outlet.'],
['Check the route','Drive from the property to your usual destination at the time you normally leave. If your route crosses the Snake River, try a second crossing on the return trip.']],
['Rexburg','39097','Check how the driveway, garage and winter parking rules work together before you buy.','Where will the cars go when it snows?','Rexburg publishes seasonal restrictions on overnight street parking. Start with the city notice and confirm this winter’s dates and any exceptions before counting street spaces.','City of Rexburg winter parking notice','https://www.rexburg.id.gov/article/1944003',
['Measure usable depth','Measure from the closed garage door to the first obstruction. A water heater, stairs or shelving can take away the last few feet a pickup needs.'],
['Plan for snow storage','Look for a place to pile snow that leaves room for a second vehicle. Check the slope from the driveway to the garage and where runoff will go.'],
['Read the maintenance terms','For an attached home, ask who clears the driveway and sidewalks, how quickly they respond and which costs are covered by dues.']],
['Rigby','39387','Separate the land you can buy from the space you can actually use for a shop.','Which office answers your building question?','Jefferson County handles building permits for Rigby, but its land-use jurisdiction covers unincorporated areas. Confirm which office handles zoning for your specific parcel before laying out a shop.','Jefferson County planning and building','https://www.jcgov.us/231/Planning-Zoning-Building',
['Draw the footprint','Mark the proposed building, door swing, approach and trailer turning space on a parcel map. Allow room to back out without crossing a neighboring lot.'],
['Locate buried systems','Request available well and septic records where applicable. Plot the drainfield, replacement area, existing lines and easements before choosing a building site.'],
['Verify the intended use','Describe the actual activity to the zoning office. Storing a camper, repairing your own vehicles and operating a commercial shop are different questions. Check private covenants too.']],
['Ammon','1120','Compare connected homes by installation status, ongoing costs and the rooms where you need service.','Is fiber installed at this address?','Ammon operates an open-access fiber network with a choice of providers. A nearby connection does not establish that the house you are touring is connected. Confirm service at the exact address.','City of Ammon network overview','https://cityofammon.us/about/',
['Trace the connection','Ask the seller to point out the fiber terminal and where the line enters the home. Check whether the intended office has a wired connection.'],
['Separate the charges','Request the latest service statement. Ask the city and provider about installation costs, infrastructure payments and recurring service charges that would apply to you.'],
['Check the handoff','Confirm what equipment stays and how to activate service. If you work remotely, ask whether an installation appointment is needed after closing.']],
['Blackfoot','4286','Compare city services and private systems before choosing between an in-town house and a larger parcel.','What does the monthly utility bill cover?','Blackfoot combines water, sewer and garbage on its municipal bill. Ask which services reach the property and which are separately arranged before comparing it with a home outside city service.','City of Blackfoot utility billing','https://www.cityofblackfoot.org/170/Utility-Billing',
['Read a summer bill','Compare summer water use with winter use. Ask how the lawn is watered and whether irrigation costs appear on a separate statement.'],
['Review private systems','If the home uses a well or septic system, request available service records, equipment ages and recent test results. Budget for inspections specific to those systems.'],
['Compare annual costs','List recurring utility charges and separate one-time setup fees. For equipment you would own, obtain local repair or replacement estimates rather than assuming no monthly bill means no expense.']]
];
for(const [city,id,intro,question,body,label,source,...cards] of data){
const slug=city.toLowerCase().replaceAll(' ','-');
cards.push({
  'Idaho Falls':['Check outbuildings','Ask whether the shop has its own meter. Confirm which bills cover the house, exterior lighting and any heated detached space.'],
  Rexburg:['Test a full driveway','Sketch where every vehicle will sit with the garage doors open. Check whether guests could park without blocking the sidewalk or a shared drive.'],
  Rigby:['Check the approach','Measure the driveway at its narrowest point and allow for gates, culverts and overhead lines. Compare the clearance with your tallest trailer.'],
  Ammon:['Look beyond the router','Walk the basement, garage and any detached workspace. Ask which access points belong to the seller and what would stay with the house.'],
  Blackfoot:['Plan the transfer','Check the service start date against possession. Ask how the final meter reading will be handled so you can distinguish prior use from your first billing period.']
}[city]);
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
<section class="content buy-intro"><div class="eyebrow">BEFORE YOU TOUR</div><h2>${question}</h2>
<p class="lead">${body} <a href="${source}">${label} →</a></p>
<div class="buy-process">${cards.map(([name,copy],i)=>'<div class="process-card"><span>0'+(i+1)+'</span><h3>'+name+'</h3><p>'+copy+'</p></div>').join('')}</div>
<div class="actions"><a class="btn gold" href="/guide">Get the buyer’s guide</a><a class="btn" href="/sell#valuation">What’s my home worth?</a></div></section>
<section class="cta-band"><h2>Have a question about a property in ${city}?</h2><a class="btn" href="/contact">Let’s Talk</a></section></main>`);
if(!html.includes('noindex')||!html.includes(search+'1')||html.includes('A better home'))throw Error(slug);
fs.writeFileSync('site/'+slug+'.html',html);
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
 fs.writeFileSync('site/'+slug+'.html',html);
}
}