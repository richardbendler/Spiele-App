"""Schreibt den Buttern-Stapel (Begriffe in 30 Sekunden aufzählen) neu.

Jede Karte ist ein Themenfeld mit mehreren Kategorien, aus denen die App eine zieht.
Jede Kategorie muss sich wirklich aufzählen lassen ("Biermarken", nicht "Konfetti").
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "src/data/picoloTexts/datasets/buttern.json"

CARDS = [
    (("Am Tresen", "At the bar"), [
        ("Biermarken", "Beer brands"), ("Cocktails", "Cocktails"), ("Schnapssorten", "Kinds of spirits"),
        ("Dinge, die man an einer Bar bestellen kann", "Things you can order at a bar"),
        ("Weinsorten", "Wine varieties"), ("Trinkspiele", "Drinking games"),
    ]),
    (("Berlin", "Berlin"), [
        ("Berliner Bezirke und Kieze", "Berlin districts and neighbourhoods"), ("U-Bahnhöfe in Berlin", "Berlin U-Bahn stations"),
        ("Sehenswürdigkeiten in Berlin", "Berlin sights"), ("Berliner Clubs und Bars", "Berlin clubs and bars"),
        ("Seen in und um Berlin", "Lakes in and around Berlin"), ("Straßen in Berlin", "Streets in Berlin"),
    ]),
    (("Unterwegs", "Travel"), [
        ("Hauptstädte in Europa", "European capitals"), ("Länder in Afrika", "Countries in Africa"),
        ("Länder in Asien", "Countries in Asia"), ("Inseln", "Islands"),
        ("Städte in Deutschland", "Cities in Germany"), ("Fluggesellschaften", "Airlines"),
    ]),
    (("Musik", "Music"), [
        ("Bands", "Bands"), ("Rapperinnen und Rapper", "Rappers"), ("Musikinstrumente", "Musical instruments"),
        ("Lieder mit einem Namen im Titel", "Songs with a name in the title"),
        ("Musikrichtungen", "Music genres"), ("Musikfestivals", "Music festivals"),
    ]),
    (("Film und Serie", "Film and TV"), [
        ("Serien mit mehr als drei Staffeln", "Series with more than three seasons"), ("Disney-Filme", "Disney films"),
        ("Superhelden", "Superheroes"), ("Schauspielerinnen und Schauspieler", "Actors"),
        ("Filme mit einer Zahl im Titel", "Films with a number in the title"), ("Streamingdienste und Sender", "Streaming services and TV channels"),
    ]),
    (("Essen", "Food"), [
        ("Käsesorten", "Kinds of cheese"), ("Nudelsorten", "Types of pasta"), ("Gewürze", "Spices"),
        ("Obstsorten", "Fruits"), ("Gerichte aus Italien", "Italian dishes"), ("Süßigkeiten", "Sweets"),
    ]),
    (("Sport", "Sport"), [
        ("Sportarten mit Ball", "Sports with a ball"), ("Fußballvereine", "Football clubs"),
        ("Olympische Sportarten", "Olympic sports"), ("Sportlerinnen und Sportler", "Athletes"),
        ("Dinge im Fitnessstudio", "Things in a gym"), ("Brettspiele", "Board games"),
    ]),
    (("Marken", "Brands"), [
        ("Automarken", "Car brands"), ("Modemarken", "Fashion brands"), ("Apps auf deinem Handy", "Apps on your phone"),
        ("Supermarktketten", "Supermarket chains"), ("Fast-Food-Ketten", "Fast food chains"), ("Technikmarken", "Tech brands"),
    ]),
    (("Natur", "Nature"), [
        ("Tiere im Wald", "Forest animals"), ("Hunderassen", "Dog breeds"), ("Vogelarten", "Birds"),
        ("Blumen", "Flowers"), ("Baumarten", "Trees"), ("Tiere im Meer", "Sea creatures"),
    ]),
    (("Alltag", "Everyday life"), [
        ("Dinge in einer Küche", "Things in a kitchen"), ("Berufe", "Jobs"), ("Dinge in einer Handtasche oder einem Rucksack", "Things in a bag"),
        ("Kleidungsstücke", "Items of clothing"), ("Werkzeuge", "Tools"), ("Möbelstücke", "Furniture"),
    ]),
    (("Wissen", "Knowledge"), [
        ("Chemische Elemente", "Chemical elements"), ("Planeten und Monde", "Planets and moons"),
        ("Sprachen", "Languages"), ("Erfindungen", "Inventions"),
        ("Philosophinnen und Philosophen", "Philosophers"), ("Malerinnen und Maler", "Painters"),
    ]),
    (("Kindheit", "Childhood"), [
        ("Zeichentrickserien", "Cartoons"), ("Pokémon", "Pokémon"), ("Spielplatzspiele", "Playground games"),
        ("Märchen", "Fairy tales"), ("Videospielfiguren", "Video game characters"), ("Spielzeug", "Toys"),
    ]),
]

items = []
for (label_de, label_en), topics in CARDS:
    items.append({
        "de": f"Buttern: {label_de}",
        "en": f"Buttern: {label_en}",
        "drunkLevel": 3,
        "deepness": 1,
        "drink": True,
        "drinking": True,
        "payload": {
            "type": "buttern",
            "topicBuckets": [{
                "min": 0,
                "max": 10,
                "label": {"de": label_de, "en": label_en},
                "topics": [{"de": de, "en": en} for de, en in topics],
            }],
        },
    })

data = json.loads(OUT.read_text(encoding="utf-8"))
data["items"] = items
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(len(items), "Karten,", sum(len(t) for _, t in CARDS), "Kategorien")
