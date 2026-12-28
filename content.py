# Guides (G) and news (N, newest first). Every item needs a real source.
CHECKED = '28 December 2026'
S = {
 'aad': ('Sunscreen FAQs, American Academy of Dermatology', 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/sunscreen-faqs'),
 'face': ('Misuse of topical corticosteroids over face, Indian Dermatology Online Journal, 2017', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5447338'),
 'multi': ('Topical corticosteroid abuse on the face, study of 12 Indian centres, IJDVL, 2011', 'https://pubmed.ncbi.nlm.nih.gov/21393945/'),
 'kash': ('Interview with Dr. Seerat Fatima, Kashmir Observer, 20 December 2026', 'https://kashmirobserver.net/2026/12/20/a-dermatologists-warning-on-kashmirs-skincare-boom/'),
 'tel': ('Skin-lightening creams and heavy-metal poisoning, Telangana Today, 22 November 2026', 'https://telanganatoday.com/whitening-creams-can-damage-kidneys-74772228'),
 'week': ('CDSCO alert explained, The Week, 15 September 2026', 'https://www.theweek.in/news/health/2026/09/15/cdsco-flags-pakistani-cosmetic-products-over-excessive-heavy-metals-what-consumers-need-to-know.html'),
 'merc': ('Mercury and health, World Health Organization', 'https://www.who.int/en/news-room/fact-sheets/detail/mercury-and-health'),
 'ring': ('Ringworm, NHS', 'https://www.nhs.uk/conditions/ringworm/'),
 'acne': ('Acne, NHS', 'https://www.nhs.uk/conditions/Acne/'),
 'ecz': ('Atopic eczema, NHS', 'https://www.nhs.uk/conditions/atopic-eczema/'),
 'lep': ('Leprosy, World Health Organization', 'https://www.who.int/news-room/fact-sheets/detail/leprosy'),
 'lday': ('World Leprosy Day, World Health Organization', 'https://www.who.int/campaigns/world-leprosy-day'),
 'mole': ('Moles, NHS', 'https://www.nhs.uk/conditions/moles/'),
}
def ul(*x): return '<ul>' + ''.join(f'<li>{i}</li>' for i in x) + '</ul>'
G = [
 ('steroid-creams', 'Steroid creams are not fairness creams', 'They treat real skin disease. Used on the face without advice, they can cause it.', '#d99470',
  '<path d="M2 10q10 3 14 12t14 6 14 12M16 22q2 10-4 20M24 27q8-8 18-9M8 13q4-6 2-13" fill="none" stroke="#b8322f" stroke-width="1.6" stroke-linecap="round"/>',
  '<p>Steroid creams calm inflammation, and doctors prescribe them for conditions such as eczema. The trouble starts when a strong steroid is used as an everyday face cream, often on the advice of someone who is not a doctor.</p>'
  '<h2>How common is it?</h2><p>A study at 12 dermatology centres across India looked at 2,926 people with facial skin problems. About one in seven was using a steroid cream on the face. Of those users, 29% used it as a fairness cream, general cream or aftershave, and 90% had side effects.</p>'
  '<h2>What it can do to your face</h2>' + ul('Acne-like spots, or acne that gets worse', 'Redness, itching and sensitivity to sunlight', 'Thin skin and visible tiny blood vessels', 'Dark patches and extra facial hair', 'A fungal infection that is hidden instead of treated') +
  '<h2>What to do</h2><p>Read the ingredients. Names such as betamethasone, clobetasol and mometasone are steroids. If you have used one on your face for some time, ask a dermatologist how to stop, because skin can become dependent on it. If a doctor prescribed your cream, keep following their instructions.</p>', ['multi','face','kash']),
 ('whitening-creams', 'What may be hiding in a whitening cream', 'Mercury has turned up in creams sold online and in shops. Here is how to read the pack.', '#cf9168',
  '<path d="M0 26q8-12 18-8t14-6 12 2v30H0z" fill="#f0cfb8"/><path d="M0 34q10-8 20-3t24-6v19H0z" fill="#fbe9df"/>',
  '<p>Mercury salts lighten skin by blocking melanin, the pigment that gives skin its colour. The World Health Organization calls creams that contain mercury hazardous to health. Many countries have banned them, yet they are still sold.</p>'
  '<h2>Why mercury is dangerous</h2><p>Mercury can harm the kidneys and the nervous system. Reported effects include protein in the urine, kidney failure, tremors, poor sleep and memory loss.</p>'
  '<h2>Check the pack</h2>' + ul('Manufacturer’s name and full address', 'Manufacturing licence number', 'Batch number', 'Manufacturing and expiry dates', 'An import registration number, if it was made abroad') +
  '<p>Treat a promise of fairer skin within days as a red flag, along with creams sold loose or without a label.</p>'
  '<h2>When to get help</h2><p>Stop using the cream and see a doctor if you notice frothy urine, puffy eyes, swollen feet or tiredness you cannot explain. Take the cream with you.</p>', ['merc','tel','week']),
 ('sunscreen', 'Sunscreen, without the confusion', 'Which one, how much, and whether you need it on a cloudy day.', '#c98457',
  '<path d="M22 0h22v44H22z" fill="#8f5335"/><circle cx="12" cy="12" r="6" fill="#fbe5d8"/><path d="M12 1v3M12 20v3M1 12h3M20 12h2M4 4l2 2M4 20l2-2" stroke="#fbe5d8" stroke-width="2" stroke-linecap="round"/>',
  '<h2>Which one?</h2><p>Choose SPF 30 or higher that says broad spectrum. SPF 30 filters about 97% of UVB rays. No sunscreen blocks all of them, and a higher SPF does not last longer.</p>'
  '<h2>How much?</h2><p>Use at least one teaspoon for the face. An adult needs about 30 ml, roughly a shot glass, for the whole body. Put it on about 15 minutes before you go out.</p>'
  '<h2>How often?</h2><p>Outdoors, reapply about every two hours, and again after sweating or using a towel.</p>'
  '<h2>If you get dark patches</h2><p>Visible light can worsen dark spots and melasma, and deeper skin tones are more prone to them. Tinted sunscreens contain iron oxides, which give extra protection against visible light.</p>'
  '<h2>Cloudy days and babies</h2><p>Up to 80% of UV rays can pass through cloud. Keep babies under six months out of the sun with shade and clothing instead of relying on sunscreen.</p>', ['aad']),
 ('ringworm', 'Ringworm: finish the treatment', 'It is a fungus, not a worm. It spreads easily, so use the whole course of medicine.', '#c07f58',
  '<circle cx="22" cy="22" r="13" fill="#cf9470" stroke="#8d3a2c" stroke-width="4" stroke-dasharray="5 1.5"/><circle cx="41" cy="5" r="6" fill="none" stroke="#8d3a2c" stroke-width="2.5"/>',
  '<p>Ringworm, also called tinea or daad, is a common fungal infection. The rash is often ring-shaped, scaly and itchy. It can look red, or darker than the skin around it.</p>'
  '<h2>How it spreads</h2><p>It passes through close contact with an infected person or animal, and through shared towels, combs and bedsheets.</p>'
  '<h2>What helps</h2>' + ul('Start an antifungal medicine soon. A pharmacist can advise.', 'Use it for the full course, which may be up to four weeks, even if the rash has gone.', 'Wash towels and bedsheets regularly, and do not share them.', 'Try not to scratch, because scratching can spread it.') +
  '<h2>Be careful with mixed creams</h2><p>A cream that contains a steroid can hide a fungal infection while it continues underneath.</p>'
  '<h2>See a doctor if</h2><p>The rash is on the scalp, it has not improved with an antifungal, or you have diabetes or a weakened immune system.</p>', ['ring','kash','face']),
 ('acne', 'Acne: be gentle, and get help before it scars', 'Scrubbing and squeezing make it worse. A few plain habits help.', '#dd9c7a',
  '<g fill="#b04a3c"><circle cx="11" cy="15" r="4.5"/><circle cx="31" cy="12" r="3"/><circle cx="25" cy="29" r="5.5"/><circle cx="9" cy="34" r="2.5"/><circle cx="38" cy="33" r="2"/></g><g fill="#f7d3bf"><circle cx="10" cy="14" r="1.5"/><circle cx="24" cy="27" r="1.9"/></g>',
  '<p>Acne starts when hair follicles become blocked with oil and dead skin. Bacteria then cause inflammation. Hormone changes, some medicines and greasy skin or hair products can set it off.</p>'
  '<h2>Everyday care</h2>' + ul('Wash twice a day with a gentle cleanser. Do not scrub.', 'Choose products marked non-comedogenic, which means they are made not to block pores.', 'Take make-up off at night.', 'Do not pick or squeeze. It can leave scars.') +
  '<h2>What a pharmacist can offer</h2><p>Benzoyl peroxide and salicylic acid are common treatments you can buy. Avoid steroid creams for acne: worse acne is one of their most common side effects.</p>'
  '<h2>See a doctor if</h2><p>Spots are deep, painful, widespread or leaving scars, or if acne is affecting how you feel. You do not have to wait until it is severe.</p>', ['acne','multi']),
 ('eczema', 'Dry, itchy skin that keeps coming back', 'It may be eczema. Moisturiser is the everyday treatment, even on good days.', '#b97650',
  '<path d="M0 14l12 5 8-9 10 7 14-6M12 19l4 13-8 12M30 17l2 14 12 5M16 32l16-1M20 10V0M4 16L0 28" fill="none" stroke="#f3d3c0" stroke-width="2"/>',
  '<p>Atopic eczema makes skin itchy, dry and cracked, often on the elbows, knees and hands. On brown or black skin it can look grey, purple, or darker than the skin around it, not only red. You cannot catch it from someone.</p>'
  '<h2>Common triggers</h2><p>Soap, detergent, some fabrics, dust mites, pollen, heat, changes in temperature and stress.</p>'
  '<h2>What helps</h2>' + ul('Moisturise at least twice a day, and carry on when the skin looks better.', 'Wash with a moisturising wash in place of soap.', 'Keep nails short, and rub an itch gently instead of scratching.', 'Do not cut foods from a child’s diet without a doctor’s advice.') +
  '<p>Moisturisers can soak into cloth and make it catch fire more easily. Keep away from flames, heaters and cigarettes.</p>'
  '<h2>Get help quickly if</h2><p>The skin is painful, blistered, leaking or has pus, the rash suddenly spreads, or there is fever. These can be signs of infection.</p>', ['ecz']),
 ('leprosy', 'Leprosy is curable, and a handshake is safe', 'A pale or reddish patch with no feeling needs a check-up, not silence.', '#9c5f3e',
  '<path d="M10 15q3-9 14-8t12 12-8 16-15-3-3-17z" fill="#dba988"/>',
  '<p>Leprosy is caused by slow-growing bacteria and mainly affects the skin and nerves. India, Brazil and Indonesia each reported more than 10,000 new cases in 2024.</p>'
  '<h2>The sign to know</h2><p>Look for a pale or reddish patch of skin that has lost feeling. Muscle weakness or a thickened nerve can be other signs.</p>'
  '<h2>How it does and does not spread</h2><p>It spreads through droplets from the nose and mouth of an untreated person, after close contact over a long time. Shaking hands, sharing a meal or sitting together does not spread it. Someone on treatment no longer passes it on.</p>'
  '<h2>Treatment works</h2><p>A combination of medicines cures leprosy in 6 to 12 months, and WHO provides them free of charge. Early treatment can prevent disability.</p>'
  '<h2>Dates to remember</h2><p>India observes leprosy day on 30 January. World Leprosy Day is the last Sunday of January, which is 31 January in 2027.</p>', ['lep','lday']),
 ('moles', 'When a mole needs a doctor', 'Most moles are harmless. Change is the thing to watch for.', '#d29a75',
  '<path d="M13 14q5-8 13-5t9 9-3 13-13 4-9-9 3-12z" fill="#5a2c1c"/><path d="M25 11q8 1 9 9t-6 9q-4-8-3-18z" fill="#8f4a2c"/><circle cx="7" cy="37" r="1.8" fill="#7a4028"/>',
  '<p>A normal mole is usually round or oval with a smooth edge. It can be flat or raised, and may have hair. Moles are often darker on brown and black skin, and it is common for new ones to appear in childhood and the teenage years.</p>'
  '<h2>See a doctor if a mole</h2>' + ul('changes size, shape or colour', 'has uneven edges or more than two colours', 'itches, hurts, bleeds or becomes crusty') +
  '<p>Also ask about any new or unusual mark that has not gone after a few weeks.</p>'
  '<h2>A simple habit</h2><p>Take a clear photo of a mole you are unsure about, with a coin beside it for size. It makes change easier to see. Do not wait to compare photos if it is already bleeding or changing.</p>', ['mole']),
]
N = [
 ('2026-12-20', '20 December 2026', 'Srinagar dermatologist warns about fairness creams and home remedies', 'Dr. Seerat Fatima says creams with strong steroids or mercury can cause lasting damage, and that lemon juice, baking soda and toothpaste can burn the skin.', [('Kashmir Observer', S['kash'][1])]),
 ('2026-11-23', '23 November 2026', 'US approves first tablet for the most common type of vitiligo', 'Upadacitinib is for people aged 12 and over with nonsegmental vitiligo. In two trials, about one in four patients regained most of their facial colour after 48 weeks, compared with about one in 15 on a dummy tablet. It carries serious warnings, including infections and blood clots. This is a US decision.', [('Dermatology Times', 'https://www.dermatologytimes.com/view/fda-approves-upadacitinib-first-systemic-option-nonsegmental-vitiligo')]),
 ('2026-11-22', '22 November 2026', 'Experts link unlicensed whitening creams to kidney damage', 'Health experts say mercury builds up in the kidneys and can damage their filters. They advise checking the label for licence and batch numbers.', [('Telangana Today', S['tel'][1])]),
 ('2026-11-04', '4 November 2026', 'More countries adopt WHO’s plan for neglected skin diseases', 'WHO says the number using its skin disease strategy has already passed the 2030 target, but funding for neglected tropical diseases is about 30% below its level before Covid-19.', [('World Health Organization', 'https://www.who.int/news/item/04-11-2026-progress-against-neglected-tropical-diseases-requires-sustained-action')]),
 ('2026-09-15', '15 September 2026', 'India’s drug regulator warns against two whitening creams', 'CDSCO named Goree Beauty Cream and Chandni Whitening Cream, saying they contain heavy metals above the limit and are not authorised for import. It told people not to buy or use them.', [('The Week', S['week'][1]), ('Free Press Journal', 'https://www.freepressjournal.in/mumbai/cdsco-flags-goree-beauty-cream-again-over-toxic-heavy-metals-maharashtra-fda-had-acted-in-july')]),
]
