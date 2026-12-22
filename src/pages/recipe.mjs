export const orderFlow = ["cart-drawer", "checkout-form", "order-tracker"];
// Keep the checkout together. All other sections can move independently.
export function blocksFor(sections) {
  return [
    ...new Set(sections.flatMap((id) => (id === "shop" ? orderFlow : [id]))),
  ];
}

export function readSections(value, defaults, allowed) {
  const ids = [
    ...new Set((value || "").split(",").filter((id) => allowed.includes(id))),
  ];
  return ids.length ? ids : defaults;
}

// Same imports and props in the hosted preview and the exported React project.
export function components(ids, metadata) {
  const imports = [],
    entries = [];
  for (const id of ids) {
    const name = id === "shop" ? "Shop" : metadata[id].component;
    const path = id === "shop" ? "./shop" : "../blocks/" + id;
    imports.push(`import { ${name} } from "${path}";`);
    const linked = {
      "lab-nha-kinh-plan": 'onRoom={value=>studio.change("room",value)}',
      "lab-nha-kinh-area":
        'key={studio.values.room} room={page.sections.includes("lab-nha-kinh-plan")?studio.values.room??"6x4":undefined}',
      "lab-tren-may-scene": "stop={Number(studio.values.stop??0)}",
      "lab-tren-may-route":
        'stop={Number(studio.values.stop??0)} onStop={next=>studio.change("stop",String(next))}',
      "lab-tren-may-note": "stop={Number(studio.values.stop??0)}",
      "lab-vi-so-scene": 'locked={studio.values.locks==="000"}',
      "lab-vi-so-switch": 'onAccess={v=>studio.change("locks",v)}',
      "lab-vi-so-divide": 'onSplit={v=>studio.change("split",v)}',
      "lab-buom-scene": "specimen={Number(studio.values.butterfly ?? 0)}",
      "lab-phao-scene": "tint={studio.values.phao} score={studio.score}",
      "lab-phao-rgb": 'onColor={hex=>studio.change("phao",hex)}',
      "lab-phao-beat": "onScore={studio.setScore} color={studio.values.phao}",
      "lab-lang-kinh-scene":
        "light={studio.values.light} gel={studio.values.gel}",
      "lab-lang-kinh-rgb": 'onColor={hex=>studio.change("light",hex)}',
      "lab-lang-kinh-dye": 'onGel={hex=>studio.change("gel",hex)}',
      "lab-sua-bien-slots": 'onTime={value=>studio.change("visit",value)}',
      "lab-sua-bien-cart":
        'time={page.sections.includes("lab-sua-bien-slots") ? studio.values.visit ?? "" : undefined}',
      "lab-pixel-weave":
        "onPattern={studio.setPixels} tint={studio.values.pixel}",
      "lab-pixel-scene": "pattern={studio.pixels} tint={studio.values.pixel}",
      "lab-pixel-rgb": 'onColor={hex=>studio.change("pixel",hex)}',
      "lab-be-ca-scene": "tint={studio.values.aquarium}",
      "lab-be-ca-rgb": 'onColor={hex=>studio.change("aquarium",hex)}',
      "produce-bag": "onBag={studio.setBag}",
      "pickup-clock": "onPickup={time=>studio.change('pickup',time)}",
      "market-price": "onStall={studio.setStall}",
      "market-receipt":
        "items={page.sections.includes('produce-bag')||page.sections.includes('market-price')?[...(page.sections.includes('produce-bag')?studio.bag:[]),...(page.sections.includes('market-price')&&studio.stall?[studio.stall]:[])]:undefined} pickup={page.sections.includes('pickup-clock')?studio.values.pickup||'06:00':undefined}",
      "rail-route": "onStop={stop=>studio.change('stop',stop)}",
      "rail-car":
        "onCount={n=>studio.change('riders',String(n))} rate={Number(studio.values.fare||90)}",
      "rail-fare":
        "count={page.sections.includes('rail-car')?Number(studio.values.riders??2):undefined} onRate={v=>studio.change('fare',String(v))}",
      "rail-pass":
        "stop={page.sections.includes('rail-route')?studio.values.stop||'07:15 · Huế':undefined}",
      "daily-feature":
        "articles={studio.articles} selected={studio.article} onSelect={studio.read}",
      "reader-font":
        "articles={studio.articles} selected={studio.article} onSelect={studio.read}",
      "reading-shelf":
        "articles={studio.articles} selected={studio.article} onSelect={studio.read}",
      "press-archive":
        "articles={studio.articles} selected={studio.article} onSelect={studio.read}",
      "seat-map":
        'key={studio.values.screening} onPick={list=>studio.change("chairs",list.join(","))}',
      "room-plans": 'onRoom={i=>studio.change("stay",String(i))}',
      "resort-services":
        'onServices={flags=>studio.change("services",flags.map(Number).join(""))}',
      "resort-day": 'onAgenda={ids=>studio.change("agenda",ids.join(","))}',
      "resort-inbox": 'onMessage={text=>studio.change("reception",text)}',
      "local-forecast":
        'temperature={studio.temperature} onUnit={flag=>studio.change("imperial",flag?"1":"0")} onCity={i=>studio.change("city",String(i))}',
      "humidity-bars": "city={Number(studio.values.city??0)}",
      "hourly-sun": 'onHour={h=>studio.change("hour",String(h))}',
      "lab-espresso-ratio":
        'onBrew={(grams,ratio)=>studio.change("brew",grams+","+ratio)}',
      "lab-espresso-timer":
        'onDuration={v=>studio.change("duration",String(v))}',
      "lab-buom-map": 'onHabitat={i=>studio.change("habitat",String(i))}',
      "lab-buom-steps": 'onPhase={i=>studio.change("phase",String(i))}',
    }[id];
    const attrs =
      {
        shop: 'page={page} choice={page.sections.includes("vinyl-deck") ? choice : ""}',
        "bento-portfolio": "name={page.name}",
        "type-stage": "initialText={page.name}",
        "terrain-postcards": "onSelect={setPlace}",
        "vinyl-deck": "onSelect={setChoice} selectedRecord={choice}",
        "cinema-bill": "onFilm={booking?.film} selectedFilm={booking?.title}",
        "cinema-times":
          "key={booking?.title} film={booking?.title} onShow={booking?.time}",
        "cinema-hall": "key={booking?.session} onSeats={booking?.seats}",
        "snack-box": "onExtras={booking?.extras}",
        "seat-map": 'cinema={page.id === "film"}',
        "newsletter-form":
          "title={page.news ?? 'Thư mới từ ' + page.name} description={page.chapter?.order === page.sections.join(',') ? page.chapter?.last : undefined}",
        "feature-grid":
          'title={page.id === "bep" ? "Thực đơn tối" : page.name} features={page.features?.map(([title,description]) => ({title,description}))}',
        "faq-accordion":
          "items={page.faq?.map(([question,answer]) => ({question,answer}))}",
        "booking-form":
          'services={page.services?.map(([name,duration,price],i) => ({id:String(i),name:place ? name + " · " + place : name,duration,price}))} timeSlots={page.slots}',
      }[id] ?? "";
    // A single piece has no neighbouring blocks to drive its controlled props.
    const render = linked
      ? `studio ? <${name} ${attrs} ${linked} /> : <${name} ${attrs} />`
      : `<${name} ${attrs} />`;
    entries.push(
      `  "${id}": ({page, choice, setChoice, place, setPlace, booking, studio}) => ${render},`,
    );
  }
  return (
    imports.join("\n") +
    '\nimport type { Renderers } from "./page";\nexport const sections: Renderers = {\n' +
    entries.join("\n") +
    "\n};\n"
  );
}
