# Blog posts, newest first. A guide covers a condition; a blog answers one everyday question a reader would ask.
# Every fact needs a source in BS. No invented people, cases or quotes. 'checked' is the day the sources were read.
from content import ul

BS = {
 'nhs': ('Scabies, NHS', 'https://www.nhs.uk/conditions/scabies/'),
 'who': ('Scabies fact sheet, World Health Organization', 'https://www.who.int/news-room/fact-sheets/detail/scabies'),
 'cdc': ('About scabies, US Centers for Disease Control and Prevention', 'https://www.cdc.gov/scabies/about/index.html'),
 'cdcp': ('Preventing scabies, US Centers for Disease Control and Prevention', 'https://www.cdc.gov/scabies/prevention/index.html'),
 'derm': ('Scabies, DermNet', 'https://dermnetnz.org/topics/scabies'),
}

B = [
 dict(slug='family-itching-at-night', series='myth',
  title='Why is everyone at home itching at night?',
  desc='One person starts scratching. Weeks later, so does someone else. It may be scabies, and it is not about being dirty.',
  date='2026-12-28', checked='28 December 2026',
  short='If two or more people at home itch, and it is worse at night, ask a doctor about scabies. It can be treated. What matters most is treating everyone at home at the same time, even those who feel fine.',
  body=
  '<p>First you blame the dry air. Then the new soap, or mosquitoes. But the itch is worst in bed, and now your sister has it too.</p>'
  '<p>An itch that moves through a household is a clue worth taking to a doctor.</p>'
  '<h2>So what is scabies?</h2><p>Tiny mites get into the top of the skin, and the skin reacts with a strong itch and small bumps. It is very common. The World Health Organization says at least 200 million people have it at any one time.</p>'
  '<h2>Where should I look?</h2>' + ul('Between the fingers and around the wrists', 'Under the arms', 'Around the waist, groin and bottom', 'In babies and young children, also the head, neck, palms and soles') +
  '<p>On brown or black skin the bumps can be harder to see, but you can often feel them.</p>'
  '<h2>Does it mean we are not clean?</h2><p>No. The NHS says scabies has nothing to do with poor hygiene. It spreads through close skin contact, which is why people who live together often share it. Anyone can get it.</p>'
  '<h2>Nobody else is itching. Are they fine?</h2><p>Not always. The first time someone gets scabies, the itch can take four to eight weeks to start. They can pass it on during that time.</p>'
  '<p>So if a doctor confirms scabies, everyone at home needs treatment at the same time. If one person is left out, the mites can come back to the rest.</p>'
  '<h2>What happens after we see a doctor?</h2>' + ul(
   'The usual treatment is a cream or lotion for the whole body, not only the itchy spots. Ask whether to include the face and scalp, because advice differs, especially for children.',
   'Ask when to repeat it. A second round about a week later is common.',
   'On the day you start, wash bedding, towels and recently worn clothes in hot water, then dry them in a hot dryer or strong sun.',
   'Seal anything you cannot wash in a plastic bag for a week.',
   'Tell the doctor about any baby or young child at home, and if anyone is pregnant or breastfeeding. Some medicines do not suit them.') +
  '<h2>We used the cream. Why does it still itch?</h2><p>The itch can last a few weeks after the mites are dead, and may feel worse at first. That alone does not mean the treatment failed. Go back if you still itch after two to four weeks, or if new bumps appear.</p>'
  '<h2>Can I just use the itch cream we have?</h2><p>Check the pack first. A steroid cream used on scabies by mistake can change how the rash looks and delay the right diagnosis, sometimes by months. Our guide to <a href="../guides/steroid-creams.html">steroid creams</a> has names to look for.</p>'
  '<h2>Do not wait if</h2>' + ul('the skin has sores or pus, or looks infected', 'the rash is thick, crusted and flaky', 'a baby or a child under two is itching, or lives with someone who has scabies'),
  src=['nhs', 'who', 'cdc', 'cdcp', 'derm']),
]
