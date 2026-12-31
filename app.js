(() => {
  'use strict';

  const STORAGE_KEY = 'chronical-post-office-launch-v1';

  const LETTER_PARAGRAPHS = [
    'Dear Chronical Post Office,',
    'My name is Nia. I am ten years old. I live in Titusville, Florida, near the Kennedy Space Center. On July 16, 1969, a giant rocket lifted off and went to the moon. My whole family watched from a viewing area. The sky lit up, and I was afraid for a second, then everyone cheered.',
    'I want to write to my cousin Eli in Ohio, but I do not know what to say about the launch. Can you help me?',
    'Nia'
  ];

  const LETTER_TEXT = LETTER_PARAGRAPHS.join(' ');

  const MAILBOX_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="mailboxTitle mailboxDesc">
      <title id="mailboxTitle">A bright storybook mailbox with a clock face</title>
      <desc id="mailboxDesc">A red mailbox with a clock face stands on green hills under a blue sky with a sun and clouds. A paper letter rests in front of it.</desc>
      <rect width="640" height="420" fill="#9fe3f7"/>
      <circle cx="545" cy="95" r="82" fill="#ffd166" opacity="0.28"/>
      <circle cx="545" cy="95" r="56" fill="#ffd166"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="110" rx="64" ry="30"/>
        <ellipse cx="174" cy="100" rx="46" ry="26"/>
        <ellipse cx="76" cy="104" rx="40" ry="22"/>
        <ellipse cx="430" cy="165" rx="54" ry="24"/>
        <ellipse cx="474" cy="156" rx="36" ry="20"/>
      </g>
      <path d="M0 320q120-70 260 0t260-20v120H0z" fill="#8ed081"/>
      <path d="M0 355q160-55 340 0t300-10v105H0z" fill="#6cc47a"/>
      <path d="M0 382h640M0 398h640" stroke="#b9a58a" stroke-width="8"/>
      <g>
        <path d="M190 180h260l-34 160h-192z" fill="#ef476f" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
        <path d="M160 180h320l-36 52H196z" fill="#c92f52" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
        <circle cx="320" cy="265" r="52" fill="#fff7e6" stroke="#102a43" stroke-width="6"/>
        <circle cx="320" cy="265" r="38" fill="#ffffff" stroke="#8f6a2f" stroke-width="4"/>
        <path d="M320 265V232m0 33l30 16" fill="none" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
        <path d="M470 240v-70" stroke="#102a43" stroke-width="8" stroke-linecap="round"/>
        <path d="M470 176h66l20 22-20 22H470z" fill="#ffd166" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
        <rect x="250" y="220" width="140" height="86" rx="6" fill="#fff7e6" transform="rotate(-4 320 263)"/>
        <path d="M262 228l78 58 78-58" fill="none" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      </g>
      <path d="M430 90q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="340" r="9" fill="#ff8fa3"/>
      <circle cx="112" cy="350" r="6" fill="#ffd166"/>
      <circle cx="560" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="582" cy="360" r="6" fill="#ffd166"/>
    </svg>`;

  const ROCKET_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="rocketTitle rocketDesc">
      <title id="rocketTitle">A bright Saturn V rocket at a launch pad</title>
      <desc id="rocketDesc">A tall white rocket with blue fins and a red nose cone stands on a launch pad beside a gray service tower under a blue sky with a sun, clouds, and green Florida hills.</desc>
      <rect width="640" height="420" fill="#9fe3f7"/>
      <circle cx="545" cy="95" r="82" fill="#ffd166" opacity="0.28"/>
      <circle cx="545" cy="95" r="56" fill="#ffd166"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="110" rx="64" ry="30"/>
        <ellipse cx="174" cy="100" rx="46" ry="26"/>
        <ellipse cx="76" cy="104" rx="40" ry="22"/>
        <ellipse cx="430" cy="165" rx="54" ry="24"/>
        <ellipse cx="474" cy="156" rx="36" ry="20"/>
      </g>
      <path d="M0 320q120-70 260 0t260-20v120H0z" fill="#8ed081"/>
      <path d="M0 355q160-55 340 0t300-10v105H0z" fill="#6cc47a"/>
      <path d="M0 382h640M0 398h640" stroke="#b9a58a" stroke-width="8"/>
      <path d="M470 330V150m-40 180V170m80 160V140" stroke="#6b7f8f" stroke-width="14" stroke-linecap="round"/>
      <path d="M455 180h90M455 240h90M455 300h90" stroke="#6b7f8f" stroke-width="8" stroke-linecap="round"/>
      <rect x="468" y="140" width="104" height="24" rx="6" fill="#8b9aa6" stroke="#102a43" stroke-width="4"/>
      <rect x="486" y="170" width="68" height="140" rx="8" fill="#b8c4cc" stroke="#102a43" stroke-width="4"/>
      <circle cx="520" cy="240" r="10" fill="#102a43"/>
      <path d="M520 170v80" stroke="#102a43" stroke-width="6"/>
      <rect x="240" y="180" width="90" height="160" rx="10" fill="#fff7e6" stroke="#102a43" stroke-width="6"/>
      <path d="M240 180h90L285 90z" fill="#ef476f" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
      <rect x="240" y="230" width="90" height="18" rx="6" fill="#118ab2" stroke="#102a43" stroke-width="4"/>
      <rect x="240" y="275" width="90" height="18" rx="6" fill="#118ab2" stroke="#102a43" stroke-width="4"/>
      <path d="M240 250l-45 65h45z" fill="#118ab2" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <path d="M330 250l45 65h-45z" fill="#118ab2" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="262" cy="210" r="12" fill="#9fe3f7" stroke="#102a43" stroke-width="4"/>
      <circle cx="288" cy="210" r="12" fill="#9fe3f7" stroke="#102a43" stroke-width="4"/>
      <path d="M262 210v-12M288 210v-12" stroke="#102a43" stroke-width="3"/>
      <path d="M260 340q20 45 0 90q-20-45 0-90z" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <path d="M270 340q12 30 0 60q-12-30 0-60z" fill="#ef476f"/>
      <path d="M40 330q30-20 60 0t60 0" fill="none" stroke="#3f8f4a" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
      <circle cx="90" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="112" cy="360" r="6" fill="#ffd166"/>
      <circle cx="585" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="605" cy="362" r="6" fill="#ffd166"/>
      <path d="M120 120q10-10 20 0t20 0M160 110q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
    </svg>`;

  const PIP_SVG = `
    <svg viewBox="0 0 240 260" role="img" aria-labelledby="pipTitle pipDesc">
      <title id="pipTitle">Pip, a clockwork pocket watch</title>
      <desc id="pipDesc">A teal pocket watch with a gold crown, cream face, friendly eyes and smile, and a small coral scarf.</desc>
      <path d="M120 52c0-24 26-24 26-10" fill="none" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
      <rect x="102" y="20" width="36" height="24" rx="8" fill="#ffd166" stroke="#102a43" stroke-width="5"/>
      <circle cx="120" cy="145" r="92" fill="#0b8f83" stroke="#102a43" stroke-width="8"/>
      <circle cx="120" cy="145" r="74" fill="#fff7e6"/>
      <circle cx="120" cy="145" r="66" fill="#ffffff" stroke="#8f6a2f" stroke-width="3"/>
      <path d="M120 145V104m0 41l34 18" fill="none" stroke="#102a43" stroke-width="7" stroke-linecap="round"/>
      <circle cx="120" cy="145" r="9" fill="#ef476f"/>
      <circle cx="94" cy="134" r="10" fill="#102a43"/>
      <circle cx="146" cy="134" r="10" fill="#102a43"/>
      <path d="M98 168c12 16 32 16 44 0" fill="none" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
      <path d="M70 205c6-18 20-26 34-26s28 8 34 26" fill="#ef476f" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="78" cy="214" r="10" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <circle cx="162" cy="214" r="10" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
    </svg>`;

  const TRAIN_SVG = `
    <svg viewBox="0 0 640 400" role="img" aria-labelledby="trainTitle trainDesc">
      <title id="trainTitle">A colorful steam train at a wooden depot</title>
      <desc id="trainDesc">A red steam train and a blue passenger car wait at a wooden depot on a green hill under a bright sky.</desc>
      <rect width="640" height="400" fill="#9fe3f7"/>
      <circle cx="555" cy="85" r="72" fill="#ffd166" opacity="0.3"/>
      <circle cx="555" cy="85" r="46" fill="#ffd166"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="100" rx="64" ry="28"/>
        <ellipse cx="172" cy="92" rx="44" ry="24"/>
        <ellipse cx="76" cy="95" rx="38" ry="20"/>
        <ellipse cx="430" cy="140" rx="48" ry="20"/>
      </g>
      <path d="M0 285q140-75 320 0t320-5v120H0z" fill="#8ed081"/>
      <path d="M0 325q170-55 360 0t280-10v110H0z" fill="#6cc47a"/>
      <path d="M55 260V165h210v95z" fill="#8b5e3c" stroke="#102a43" stroke-width="5"/>
      <path d="M42 165h235l-35-55H77z" fill="#6b452c" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <rect x="95" y="190" width="55" height="45" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="175" y="190" width="55" height="45" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <circle cx="225" cy="235" r="18" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <path d="M225 235v-10m0 8l10 6" fill="none" stroke="#102a43" stroke-width="3" stroke-linecap="round"/>
      <rect x="55" y="250" width="310" height="16" fill="#c9a77c" stroke="#102a43" stroke-width="3"/>
      <circle cx="285" cy="225" r="14" fill="#d9a06b"/>
      <rect x="271" y="240" width="28" height="42" rx="10" fill="#118ab2" stroke="#102a43" stroke-width="3"/>
      <path d="M271 250h-18m40 0h18" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <rect x="285" y="210" width="165" height="75" rx="10" fill="#118ab2" stroke="#102a43" stroke-width="5"/>
      <rect x="305" y="228" width="32" height="28" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="347" y="228" width="32" height="28" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="389" y="228" width="32" height="28" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="455" y="190" width="165" height="100" rx="12" fill="#ef476f" stroke="#102a43" stroke-width="5"/>
      <rect x="480" y="160" width="42" height="45" rx="6" fill="#c92f52" stroke="#102a43" stroke-width="4"/>
      <rect x="500" y="205" width="70" height="34" rx="6" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <rect x="575" y="205" width="30" height="34" rx="6" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
      <path d="M455 245h-35l-18 28h88z" fill="#c92f52" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="330" cy="292" r="26" fill="#102a43"/>
      <circle cx="380" cy="292" r="26" fill="#102a43"/>
      <circle cx="500" cy="300" r="28" fill="#102a43"/>
      <circle cx="565" cy="300" r="28" fill="#102a43"/>
      <circle cx="330" cy="292" r="10" fill="#ffd166"/>
      <circle cx="380" cy="292" r="10" fill="#ffd166"/>
      <circle cx="500" cy="300" r="10" fill="#ffd166"/>
      <circle cx="565" cy="300" r="10" fill="#ffd166"/>
      <path d="M520 150q-22-38 0-72q22-34 0-68" fill="none" stroke="#ffffff" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
      <path d="M555 150q-18-30 0-56q18-26 0-52" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" opacity="0.75"/>
      <path d="M250 335h390M250 360h390" stroke="#6b5f4f" stroke-width="7"/>
      <path d="M420 90q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="350" r="8" fill="#ff8fa3"/>
      <circle cx="112" cy="360" r="6" fill="#ffd166"/>
      <circle cx="600" cy="350" r="8" fill="#ff8fa3"/>
    </svg>`;

  const MAP_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="mapTitle mapDesc">
      <title id="mapTitle">A bright map of Florida with a railroad line</title>
      <desc id="mapDesc">A stylized map of Florida with a dashed coral railroad line connecting Jacksonville in the north to Cypress Grove in the center.</desc>
      <rect width="640" height="420" fill="#8ed6f0"/>
      <path d="M150 90h320l50 70-10 70-40 60-50 40-70 20-100-30-60-65-35-100z" fill="#b8e0a8" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <path d="M180 130h220" stroke="#8bc34a" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
      <path d="M220 180q20 20 40 0M270 220q20 20 40 0" stroke="#6cc47a" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>
      <text x="260" y="145" font-family="Atkinson Hyperlegible, sans-serif" font-size="26" font-weight="700" fill="#102a43" text-anchor="middle">Florida</text>
      <text x="560" y="190" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(75 560 190)">Atlantic Ocean</text>
      <text x="70" y="270" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(-75 70 270)">Gulf of Mexico</text>
      <path d="M170 180l160 40 140-40" fill="none" stroke="#ef476f" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
      <circle cx="170" cy="180" r="11" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="188" y="185" font-family="Atkinson Hyperlegible, sans-serif" font-size="21" font-weight="700" fill="#102a43">Jacksonville</text>
      <circle cx="330" cy="220" r="11" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="348" y="225" font-family="Atkinson Hyperlegible, sans-serif" font-size="21" font-weight="700" fill="#102a43">Cypress Grove</text>
      <text x="250" y="207" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" font-weight="700" fill="#a12a45">Railroad</text>
      <g transform="translate(560 330)">
        <circle r="30" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <path d="M0-20 10 8 0 0-10 8z" fill="#ef476f"/>
        <text y="45" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" font-weight="700" fill="#102a43">N</text>
      </g>
      <g transform="translate(60 60)">
        <rect width="110" height="12" fill="#fff7e6" stroke="#102a43" stroke-width="2"/>
        <path d="M0 0v12M55 0v12M110 0v12" stroke="#102a43"/>
        <text x="0" y="-10" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">0</text>
        <text x="110" y="-10" text-anchor="end" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">20 miles</text>
      </g>
      <g transform="translate(470 60)">
        <rect x="0" y="0" width="120" height="62" rx="8" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <text x="12" y="22" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Legend</text>
        <line x1="14" y1="42" x2="44" y2="42" stroke="#ef476f" stroke-width="6" stroke-dasharray="6 5"/>
        <circle cx="29" cy="58" r="6" fill="#ffd166" stroke="#102a43" stroke-width="2"/>
        <text x="54" y="47" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Railroad</text>
        <text x="54" y="63" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Town</text>
      </g>
    </svg>`;

  const SPACE_MAP_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="spaceMapTitle spaceMapDesc">
      <title id="spaceMapTitle">A bright map of Florida showing Titusville and the Kennedy Space Center</title>
      <desc id="spaceMapDesc">A stylized map of Florida with Titusville on the east coast, Merritt Island and the Kennedy Space Center nearby, the Indian River and Atlantic Ocean to the east, and the Gulf of Mexico to the west.</desc>
      <rect width="640" height="420" fill="#8ed6f0"/>
      <path d="M120 140C180 110 300 100 400 120l80 40 20 60-30 50 30 50-70 40-150 20-210-30-70-60-40-90z" fill="#b8e0a8" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
      <path d="M180 180h220" stroke="#8bc34a" stroke-width="8" stroke-linecap="round" opacity="0.6"/>
      <path d="M220 230q20 20 40 0M270 270q20 20 40 0" stroke="#6cc47a" stroke-width="6" fill="none" stroke-linecap="round" opacity="0.8"/>
      <text x="260" y="160" font-family="Atkinson Hyperlegible, sans-serif" font-size="26" font-weight="700" fill="#102a43" text-anchor="middle">Florida</text>
      <text x="560" y="210" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(75 560 210)">Atlantic Ocean</text>
      <text x="70" y="290" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" fill="#102a43" transform="rotate(-75 70 290)">Gulf of Mexico</text>
      <path d="M430 210q40 10 80 10" fill="none" stroke="#118ab2" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
      <text x="438" y="205" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Indian River</text>
      <circle cx="445" cy="225" r="12" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="465" y="230" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#102a43">Titusville</text>
      <path d="M445 225l18-18" stroke="#102a43" stroke-width="4"/>
      <circle cx="463" cy="207" r="8" fill="#ef476f" stroke="#102a43" stroke-width="3"/>
      <text x="478" y="202" font-family="Atkinson Hyperlegible, sans-serif" font-size="17" font-weight="700" fill="#102a43">Kennedy Space Center</text>
      <g transform="translate(560 330)">
        <circle r="30" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <path d="M0-20 10 8 0 0-10 8z" fill="#ef476f"/>
        <text y="45" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" font-weight="700" fill="#102a43">N</text>
      </g>
      <g transform="translate(60 60)">
        <rect width="110" height="12" fill="#fff7e6" stroke="#102a43" stroke-width="2"/>
        <path d="M0 0v12M55 0v12M110 0v12" stroke="#102a43"/>
        <text x="0" y="-10" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">0</text>
        <text x="110" y="-10" text-anchor="end" font-family="Atkinson Hyperlegible, sans-serif" font-size="15" fill="#102a43">20 miles</text>
      </g>
      <g transform="translate(440 60)">
        <rect x="0" y="0" width="150" height="72" rx="8" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <text x="12" y="22" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Legend</text>
        <circle cx="22" cy="44" r="7" fill="#ffd166" stroke="#102a43" stroke-width="2"/>
        <text x="38" y="49" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Town</text>
        <circle cx="22" cy="64" r="6" fill="#ef476f"/>
        <text x="38" y="68" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Space center</text>
      </g>
    </svg>`;

  const MINI_TRAIN_SVG = `
    <svg viewBox="0 0 140 90" role="img" aria-label="A colorful steam train">
      <rect x="8" y="30" width="85" height="40" rx="8" fill="#118ab2" stroke="#102a43" stroke-width="4"/>
      <rect x="115" y="18" width="70" height="50" rx="8" fill="#ef476f" stroke="#102a43" stroke-width="4"/>
      <rect x="130" y="28" width="40" height="24" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="2"/>
      <path d="M115 30V12h28v18" fill="#c92f52" stroke="#102a43" stroke-width="3"/>
      <circle cx="42" cy="75" r="14" fill="#102a43"/>
      <circle cx="92" cy="75" r="14" fill="#102a43"/>
      <circle cx="145" cy="75" r="14" fill="#102a43"/>
      <circle cx="42" cy="75" r="5" fill="#ffd166"/>
      <circle cx="92" cy="75" r="5" fill="#ffd166"/>
      <circle cx="145" cy="75" r="5" fill="#ffd166"/>
    </svg>`;

  const MINI_PLANE_SVG = `
    <svg viewBox="0 0 140 90" role="img" aria-label="A small red and white postal plane">
      <path d="M8 62q40 8 90 2" fill="none" stroke="#102a43" stroke-width="3" stroke-dasharray="4 5" opacity="0.4"/>
      <rect x="12" y="32" width="96" height="34" rx="14" fill="#fff7e6" stroke="#102a43" stroke-width="4"/>
      <path d="M104 40l26-12v44z" fill="#118ab2" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <rect x="10" y="20" width="28" height="22" rx="5" fill="#ef476f" stroke="#102a43" stroke-width="4"/>
      <path d="M38 40l-24 30h32z" fill="#118ab2" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <path d="M100 40l24 30h-32z" fill="#118ab2" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="70" cy="44" r="7" fill="#9fe3f7" stroke="#102a43" stroke-width="3"/>
      <circle cx="122" cy="52" r="12" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <path d="M122 40v-10M122 74v-10" stroke="#102a43" stroke-width="3" stroke-linecap="round"/>
      <rect x="92" y="58" width="26" height="16" rx="4" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
      <path d="M96 66h18" stroke="#102a43" stroke-width="2"/>
    </svg>`;

  const MOON_LANDING_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="moonLandingTitle moonLandingDesc">
      <title id="moonLandingTitle">A lunar module landing on the moon</title>
      <desc id="moonLandingDesc">A dark sky with stars and a blue Earth hangs over a gray lunar surface with craters. A gold-and-gray lunar module with four legs stands beside a flag, footprints, and a small astronaut in a white suit.</desc>
      <defs>
        <linearGradient id="moonSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0b1b3a"/>
          <stop offset="1" stop-color="#123a5e"/>
        </linearGradient>
        <linearGradient id="moonGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c3ccd2"/>
          <stop offset="1" stop-color="#8b9aa6"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#moonSky)"/>
      <g fill="#ffffff" opacity="0.9">
        <circle cx="70" cy="60" r="3"/>
        <circle cx="150" cy="110" r="2"/>
        <circle cx="240" cy="55" r="2"/>
        <circle cx="340" cy="90" r="3"/>
        <circle cx="430" cy="50" r="2"/>
        <circle cx="560" cy="120" r="2"/>
        <circle cx="600" cy="230" r="2"/>
        <circle cx="90" cy="220" r="2"/>
      </g>
      <circle cx="520" cy="90" r="46" fill="#118ab2"/>
      <circle cx="505" cy="75" r="14" fill="#9fe3f7" opacity="0.8"/>
      <circle cx="535" cy="105" r="10" fill="#2a9d8f" opacity="0.8"/>
      <circle cx="545" cy="70" r="7" fill="#ffffff" opacity="0.8"/>
      <path d="M0 300q120-45 260 0t260-10v130H0z" fill="url(#moonGround)"/>
      <path d="M0 350q180-55 380 0t260-5v80H0z" fill="#aeb8be"/>
      <g fill="#7f8b94" opacity="0.7">
        <ellipse cx="140" cy="350" rx="38" ry="14"/>
        <ellipse cx="420" cy="375" rx="55" ry="18"/>
        <ellipse cx="540" cy="340" rx="28" ry="10"/>
        <ellipse cx="260" cy="390" rx="45" ry="14"/>
      </g>
      <g>
        <path d="M250 330V180h140v150z" fill="#b8c4cc" stroke="#102a43" stroke-width="6"/>
        <path d="M250 180h140l-35-65h-70z" fill="#ffd166" stroke="#102a43" stroke-width="6" stroke-linejoin="round"/>
        <rect x="270" y="210" width="100" height="80" rx="8" fill="#fff7e6" stroke="#102a43" stroke-width="5"/>
        <path d="M270 250h100M270 285h100" stroke="#102a43" stroke-width="4" opacity="0.6"/>
        <circle cx="320" cy="330" r="18" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
        <path d="M320 330v-24m0 24l-18 18m18-18l18 18" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
        <path d="M250 330h-70m220 0h70M250 330v-45m0 45v-45M390 330v-45m0 45v-45" stroke="#102a43" stroke-width="8" stroke-linecap="round"/>
        <path d="M180 330h-35m265 0h35M250 285v-35m0 35v-35M390 285v-35m0 35v-35" stroke="#102a43" stroke-width="8" stroke-linecap="round"/>
        <path d="M220 330h-20m200 0h20M250 295v-20m140 0v-20" stroke="#6b7f8f" stroke-width="6" stroke-linecap="round"/>
        <circle cx="320" cy="180" r="8" fill="#ef476f" stroke="#102a43" stroke-width="3"/>
        <path d="M320 172v-28" stroke="#102a43" stroke-width="5" stroke-linecap="round"/>
        <circle cx="320" cy="140" r="10" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      </g>
      <g>
        <path d="M440 330V210" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
        <path d="M410 210h70l-14 22h-42z" fill="#ef476f" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/>
        <path d="M418 214h44v22h-44z" fill="#ffffff" stroke="#102a43" stroke-width="3"/>
        <path d="M418 236h44v8h-44z" fill="#102a43"/>
      </g>
      <g fill="none" stroke="#102a43" stroke-width="3" stroke-linecap="round" opacity="0.7">
        <path d="M200 360q20-25 40 0t40 0"/>
        <path d="M480 365q20-20 40 0t40 0"/>
        <path d="M520 390q18-18 36 0"/>
      </g>
      <g>
        <rect x="120" y="270" width="180" height="120" rx="18" fill="#ffffff" stroke="#102a43" stroke-width="5"/>
        <circle cx="210" cy="330" r="34" fill="#d9e2e6" stroke="#102a43" stroke-width="4"/>
        <path d="M210 296v-22M210 364v-22M176 330h-22M244 330h-22" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
        <path d="M186 330a24 24 0 0 1 48 0" fill="none" stroke="#102a43" stroke-width="4"/>
        <circle cx="210" cy="330" r="10" fill="#9fe3f7" stroke="#102a43" stroke-width="3"/>
        <path d="M120 390h180" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
      </g>
      <path d="M120 120q10-10 20 0t20 0M180 110q10-10 20 0t20 0" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      <circle cx="90" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="112" cy="360" r="6" fill="#ffd166"/>
      <circle cx="600" cy="350" r="9" fill="#ff8fa3"/>
      <circle cx="580" cy="362" r="6" fill="#ffd166"/>
    </svg>`;

  const MOON_MAP_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="moonMapTitle moonMapDesc">
      <title id="moonMapTitle">The Apollo 11 mission map</title>
      <desc id="moonMapDesc">A stylized map showing Earth, a curved route to the moon, the moon with the Sea of Tranquility landing site, and a return route, with a timeline of launch, moon landing, and splashdown.</desc>
      <rect width="640" height="420" fill="#8ed6f0"/>
      <circle cx="120" cy="170" r="85" fill="#118ab2"/>
      <path d="M80 150q30-35 70-10m-10 40q30 20 70 0m-20 50q25 15 60 0" fill="#2a9d8f" opacity="0.8"/>
      <circle cx="520" cy="170" r="70" fill="#b8c4cc" stroke="#102a43" stroke-width="5"/>
      <g fill="#8b9aa6" opacity="0.8">
        <circle cx="490" cy="145" r="12"/>
        <circle cx="540" cy="190" r="18"/>
        <circle cx="510" cy="205" r="8"/>
      </g>
      <path d="M205 170q120-120 315 0" fill="none" stroke="#ef476f" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
      <path d="M470 145l28 25-28 25" fill="none" stroke="#ef476f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M205 170l-28-25 28-25" fill="none" stroke="#ef476f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="520" cy="170" r="16" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="545" y="175" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#102a43">Sea of Tranquility</text>
      <text x="120" y="285" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="22" font-weight="700" fill="#102a43">Earth</text>
      <text x="520" y="270" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="22" font-weight="700" fill="#102a43">Moon</text>
      <rect x="70" y="330" width="500" height="64" rx="10" fill="#fff7e6" stroke="#102a43" stroke-width="4"/>
      <text x="95" y="360" font-family="Atkinson Hyperlegible, sans-serif" font-size="18" font-weight="700" fill="#102a43">Launch</text>
      <text x="245" y="360" font-family="Atkinson Hyperlegible, sans-serif" font-size="18" font-weight="700" fill="#102a43">Moon landing</text>
      <text x="425" y="360" font-family="Atkinson Hyperlegible, sans-serif" font-size="18" font-weight="700" fill="#102a43">Splashdown</text>
      <circle cx="130" cy="380" r="8" fill="#ef476f" stroke="#102a43" stroke-width="3"/>
      <circle cx="300" cy="380" r="8" fill="#118ab2" stroke="#102a43" stroke-width="3"/>
      <circle cx="470" cy="380" r="8" fill="#ffd166" stroke="#102a43" stroke-width="3"/>
    </svg>`;

  const SPLASHDOWN_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="splashdownTitle splashdownDesc">
      <title id="splashdownTitle">The Apollo 11 capsule splashing down in the Pacific</title>
      <desc id="splashdownDesc">A blue sky with clouds over the Pacific Ocean. A small command capsule floats in the water with a parachute above it, and a recovery ship with helicopters waits nearby.</desc>
      <defs>
        <linearGradient id="splashSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#9fe3f7"/>
          <stop offset="1" stop-color="#d9f3fb"/>
        </linearGradient>
        <linearGradient id="splashOcean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#118ab2"/>
          <stop offset="1" stop-color="#0b6e8f"/>
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#splashSky)"/>
      <g fill="#ffffff" opacity="0.96">
        <ellipse cx="120" cy="100" rx="70" ry="28"/>
        <ellipse cx="180" cy="92" rx="48" ry="22"/>
        <ellipse cx="70" cy="96" rx="42" ry="20"/>
        <ellipse cx="470" cy="150" rx="58" ry="24"/>
        <ellipse cx="520" cy="142" rx="38" ry="18"/>
      </g>
      <path d="M0 300q160-55 340 0t300-10v130H0z" fill="url(#splashOcean)"/>
      <path d="M0 345q180-50 380 0t260-10v95H0z" fill="#0b6e8f" opacity="0.8"/>
      <g fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.7">
        <path d="M60 360q30-18 60 0t60 0"/>
        <path d="M420 375q30-18 60 0t60 0"/>
        <path d="M220 395q25-15 50 0t50 0"/>
      </g>
      <g>
        <path d="M330 120c-30-40-20-80 10-110" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round"/>
        <path d="M340 120c-20-35-10-65 20-95" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <path d="M350 120c10-35 25-60 50-85" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <path d="M330 120c-45-25-75-10-95 25" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
        <path d="M340 120c40-30 80-35 120-20" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g>
        <path d="M280 260h180v70h-180z" fill="#fff7e6" stroke="#102a43" stroke-width="6"/>
        <path d="M280 260h180l-25-45h-130z" fill="#ffd166" stroke="#102a43" stroke-width="5" stroke-linejoin="round"/>
        <rect x="330" y="290" width="60" height="40" rx="8" fill="#b8c4cc" stroke="#102a43" stroke-width="4"/>
        <path d="M330 310h60" stroke="#102a43" stroke-width="4"/>
        <circle cx="300" cy="330" r="14" fill="#ef476f" stroke="#102a43" stroke-width="3"/>
        <circle cx="300" cy="330" r="6" fill="#ffffff"/>
        <path d="M280 330h-40m220 0h-40" stroke="#102a43" stroke-width="6" stroke-linecap="round"/>
        <path d="M300 260v-45m60 0v-45" stroke="#102a43" stroke-width="5" stroke-linecap="round"/>
        <circle cx="300" cy="210" r="12" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
        <circle cx="360" cy="210" r="12" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
        <path d="M280 330h180" stroke="#102a43" stroke-width="4" opacity="0.5"/>
      </g>
      <g>
        <path d="M500 250h110v110h-110z" fill="#8b9aa6" stroke="#102a43" stroke-width="5"/>
        <rect x="520" y="270" width="70" height="50" rx="6" fill="#b8c4cc" stroke="#102a43" stroke-width="4"/>
        <rect x="535" y="285" width="40" height="20" rx="4" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <path d="M520 300h110" stroke="#102a43" stroke-width="4"/>
        <circle cx="555" cy="250" r="18" fill="#ef476f" stroke="#102a43" stroke-width="4"/>
        <path d="M555 232v-22m0 22v-22" stroke="#102a43" stroke-width="4" stroke-linecap="round"/>
      </g>
      <g fill="#ffffff" opacity="0.9">
        <circle cx="80" cy="70" r="3"/>
        <circle cx="220" cy="60" r="2"/>
        <circle cx="600" cy="80" r="3"/>
      </g>
    </svg>`;

  const RECOVERY_MAP_SVG = `
    <svg viewBox="0 0 640 420" role="img" aria-labelledby="recoveryMapTitle recoveryMapDesc">
      <title id="recoveryMapTitle">The Apollo 11 recovery area map</title>
      <desc id="recoveryMapDesc">A stylized map of the Pacific Ocean near Hawaii showing the capsule splashdown site, the recovery ship, and a route from the moon to Earth.</desc>
      <rect width="640" height="420" fill="#8ed6f0"/>
      <path d="M0 300q160-55 340 0t300-10v130H0z" fill="#118ab2"/>
      <path d="M0 345q180-50 380 0t260-10v95H0z" fill="#0b6e8f" opacity="0.7"/>
      <g fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.6">
        <path d="M50 340q30-18 60 0t60 0"/>
        <path d="M430 360q30-18 60 0t60 0"/>
      </g>
      <path d="M180 180q120-80 280 10" fill="none" stroke="#ef476f" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
      <path d="M430 190l24 20-24 20" fill="none" stroke="#ef476f" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="470" cy="200" r="16" fill="#ffd166" stroke="#102a43" stroke-width="4"/>
      <text x="495" y="205" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#102a43">Splashdown</text>
      <circle cx="250" cy="250" r="18" fill="#ffffff" stroke="#102a43" stroke-width="4"/>
      <text x="275" y="255" font-family="Atkinson Hyperlegible, sans-serif" font-size="20" font-weight="700" fill="#102a43">Recovery ship</text>
      <path d="M180 180q-60-20-100 30" fill="none" stroke="#118ab2" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
      <text x="120" y="160" font-family="Atkinson Hyperlegible, sans-serif" font-size="18" font-weight="700" fill="#102a43">Pacific Ocean</text>
      <g transform="translate(560 320)">
        <circle r="28" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <path d="M0-18 9 7 0 0-9 7z" fill="#ef476f"/>
        <text y="42" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" font-weight="700" fill="#102a43">N</text>
      </g>
      <g>
        <rect x="80" y="60" width="190" height="74" rx="8" fill="#fff7e6" stroke="#102a43" stroke-width="3"/>
        <text x="95" y="88" font-family="Atkinson Hyperlegible, sans-serif" font-size="16" font-weight="700" fill="#102a43">Recovery area</text>
        <circle cx="105" cy="110" r="7" fill="#ffd166" stroke="#102a43" stroke-width="2"/>
        <text x="120" y="115" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Capsule</text>
        <circle cx="210" cy="110" r="7" fill="#ef476f" stroke="#102a43" stroke-width="2"/>
        <text x="225" y="115" font-family="Atkinson Hyperlegible, sans-serif" font-size="14" fill="#102a43">Recovery ship</text>
      </g>
    </svg>`;

  const LEVEL_ICONS = {
    rocket: `<svg viewBox="0 0 64 64" role="img" aria-label="Rocket"><path d="M32 8c10 8 16 20 16 32 0 10-6 18-16 24-10-6-16-14-16-24 0-12 6-24 16-32z" fill="#fff7e6" stroke="#102a43" stroke-width="4"/><path d="M32 40l-14 16h28z" fill="#ef476f" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="42" r="6" fill="#118ab2" stroke="#102a43" stroke-width="3"/><path d="M20 54l-8 10m24-10 8 10" fill="none" stroke="#102a43" stroke-width="4" stroke-linecap="round"/></svg>`,
    moon: `<svg viewBox="0 0 64 64" role="img" aria-label="Moon"><circle cx="32" cy="32" r="22" fill="#b8c4cc" stroke="#102a43" stroke-width="4"/><circle cx="24" cy="24" r="7" fill="#8b9aa6"/><circle cx="40" cy="40" r="10" fill="#8b9aa6"/><circle cx="38" cy="22" r="4" fill="#c3ccd2"/></svg>`,
    capsule: `<svg viewBox="0 0 64 64" role="img" aria-label="Capsule"><path d="M20 36h24l-8 18h-8z" fill="#fff7e6" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/><path d="M24 36h16l-4-12H28z" fill="#ffd166" stroke="#102a43" stroke-width="4" stroke-linejoin="round"/><path d="M32 12v-10" stroke="#102a43" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="6" r="5" fill="#ef476f" stroke="#102a43" stroke-width="3"/><path d="M14 54h36" stroke="#102a43" stroke-width="5" stroke-linecap="round"/></svg>`
  };

  const SOURCES = [
    {
      type: 'Primary source • a letter',
      title: 'Nia’s letter to the Chronical Post Office',
      media: `
        <div class="letter-paper source-letter">
          <p class="letter-meta">Titusville, Florida • 1969</p>
          <div class="letter-body">${letterHtml()}</div>
        </div>`,
      caption: 'Written by Nia, age 10, in Titusville, Florida, 1969.',
      question: 'What does Nia want the Post Office to help her do?',
      options: [
        { text: 'Write a letter to her cousin about the launch.', correct: true },
        { text: 'Visit the moon with a rocket.', correct: false },
        { text: 'Buy a ticket to the Kennedy Space Center.', correct: false }
      ],
      insight: 'Nia wants help writing to her cousin Eli in Ohio. A letter like this is a primary source: a first-hand account from someone who was there.',
      speakText: 'Source 1. Nia’s letter to the Chronical Post Office. Titusville, Florida, 1969. ' + LETTER_TEXT + ' What does Nia want the Post Office to help her do?'
    },
    {
      type: 'A source from the past • a drawing',
      title: 'A Saturn V rocket at a launch pad',
      media: `<div class="source-art">${ROCKET_SVG}</div>`,
      caption: 'A drawing based on 1969 photographs of the Saturn V rocket at Launch Pad 39A. The rocket was about 363 feet tall — taller than a 30-story building.',
      question: 'What does the rocket drawing show most clearly?',
      options: [
        { text: 'A giant rocket at a launch pad.', correct: true },
        { text: 'A ship at sea.', correct: false },
        { text: 'A train at a station.', correct: false }
      ],
      insight: 'The drawing shows the Saturn V rocket at a launch pad. A launch pad is a prepared area where a rocket is stacked and fueled before liftoff. The rocket had three stages and was about 363 feet tall.',
      speakText: 'Source 2. A Saturn V rocket at a launch pad. A drawing based on 1969 photographs of the Saturn V rocket at Launch Pad 39A. The rocket was about 363 feet tall, taller than a 30-story building. What does the rocket drawing show most clearly?'
    },
    {
      type: 'A source from the past • a map',
      title: 'A map of Florida and the Kennedy Space Center',
      media: `<div class="source-art">${SPACE_MAP_SVG}</div>`,
      caption: 'A map of Florida showing Titusville, Merritt Island, and the Kennedy Space Center. Apollo 11 launched on July 16, 1969.',
      question: 'What does the map show about Titusville?',
      options: [
        { text: 'It is near the Kennedy Space Center on Merritt Island.', correct: true },
        { text: 'It is in the mountains of north Florida.', correct: false },
        { text: 'It is in a desert far from the ocean.', correct: false }
      ],
      insight: 'Titusville is on Florida’s east coast, next to Merritt Island and the Kennedy Space Center. The space center is near the Indian River and the Atlantic Ocean. Rockets can launch east over the ocean.',
      speakText: 'Source 3. A map of Florida and the Kennedy Space Center. A map of Florida showing Titusville, Merritt Island, and the Kennedy Space Center. Apollo 11 launched on July 16, 1969. What does the map show about Titusville?'
    }
  ];


  function letterMedia(paragraphs, meta) {
    return `
      <div class="letter-paper source-letter">
        <p class="letter-meta">${meta}</p>
        <div class="letter-body">${paragraphs.map((text, index) => `<p${index === paragraphs.length - 1 ? ' class="sign-off"' : ''}>${escapeHtml(text)}</p>`).join('')}</div>
      </div>`;
  }

  const launch = {
    id: 'launch',
    icon: 'rocket',
    number: 1,
    title: 'The Launch Day Letter',
    shortTitle: 'Launch Day',
    date: 'July 16, 1969',
    meta: 'Titusville, Florida • 1969',
    letterMeta: 'Titusville, Florida • 1969',
    letterParagraphs: LETTER_PARAGRAPHS,
    letterText: LETTER_TEXT,
    sources: SOURCES,
    briefing: {
      kicker: 'A new job',
      h1: 'The letter from 1969',
      paragraphs: [
        'Pip found a letter stuck in the time sorter. It is from Nia, a girl in Titusville, Florida, in 1969. She watched a giant rocket launch and wants to write to her cousin, but she is not sure what to say.',
        'Your job: read the letter, investigate three sources, and help Nia write a short letter to Eli. Then add the letter to the museum.'
      ],
      checklist: ['Read Nia’s letter.', 'Investigate a letter, a drawing, and a map.', 'Write a short letter and a museum label.'],
      historianNote: 'Nia is a fictional character. The letter is a story, and the drawing and map are based on real kinds of sources from the era. Apollo 11 launched on July 16, 1969.',
      pipLine: '“I am a clockwork pocket watch and the Chronical Post Office’s courier coach. Today’s job is a launch. You can do it.”',
      buttonLabel: 'Read Nia’s letter'
    },
    write: {
      h2: 'What the sources tell us',
      h1: 'Help Nia write to Eli',
      intro: 'Write a short letter. A good letter tells Eli what is happening in Titusville and uses one fact from your sources.',
      facts: [
        { num: 1, text: '<strong>Nia wants to write to her cousin.</strong> She lives in Titusville; Eli lives in Ohio.' },
        { num: 2, text: '<strong>A giant rocket lifted off.</strong> The Saturn V was about 363 feet tall and headed to the moon.' },
        { num: 3, text: '<strong>Titusville is near the Kennedy Space Center.</strong> The space center is on Merritt Island, beside the Indian River.' }
      ],
      wordBank: ['rocket','launch','moon','Titusville','Kennedy Space Center','sky','cheered','cousin'],
      hint: 'Try starting with “Dear Eli,” then tell him what is happening in Titusville. Include one fact you learned, such as the rocket, the launch, or the moon. End with a closing like “Your friend, Nia.”',
      placeholder: 'Dear Eli,\n\nYou will not believe what is happening in Titusville.\n\nYour friend,\nNia',
      factPatterns: ['rocket','launch','moon','titusville','kennedy space center','space','merritt island','indian river','saturn v']
    },
    deliver: {
      kicker: 'Delivery complete',
      h1: 'The letter is on its way',
      lede: 'Nia folds her letter, a postal plane flies toward Ohio, and Eli reads it there. The Post Office can add the letter to the museum.',
      sceneLetter: 'Dear Eli,',
      afterLetter: 'Once Eli reads it, the letter becomes an artifact. You will write a museum label for it.',
      buttonLabel: 'Add the letter to the museum'
    },
    museum: {
      h1: 'Write a museum label',
      intro: 'A museum label helps visitors understand what the artifact is and why it matters. Write one or two sentences.',
      artifactStamp: 'Artifact 01',
      artifactMeta: 'Letter from Nia • 1969',
      wordBank: ['letter','shows','tells us','rocket','moon','launch','space','Titusville'],
      placeholder: 'This letter tells us how children watched the Apollo 11 launch in 1969. It shows that space travel was a big event that brought families together.',
      labelPatterns: 'letter|artifact|shows|tells|source|rocket|moon|launch|space|titusville|kennedy|merritt'
    },
    complete: {
      kicker: 'Exhibit sealed',
      h1: 'The Launch Day Letter is ready',
      lede: 'Nia’s letter is in the museum case, with a label written by you. The Post Office has a new story about Florida’s space age.',
      badges: ['Primary source','Map + drawing','My letter','Museum label'],
      certificateKicker: 'Chronical Post Office · Museum Exhibit',
      certificateName: 'The Launch Day Letter',
      certificateLine: 'This certifies that a junior courier completed the job: read Nia’s letter, investigated a letter, a drawing, and a map, wrote a reply, and sealed the exhibit.',
      learned: [
        'A <strong>primary source</strong> is a first-hand account from the past, like a letter written by someone who was there.',
        'A <strong>drawing</strong> and a <strong>map</strong> are sources that help us picture places and events. Good sources can be combined to build a clearer picture.',
        'The <strong>Saturn V rocket</strong> launched the Apollo 11 mission toward the moon in 1969. It was about 363 feet tall.',
        'Writers use <strong>letters</strong> to share news, ask for help, and stay in touch with people they care about.'
      ],
      teacherNotes: [
        '<strong>Social studies (Florida B.E.S.T.):</strong> SS.3.A.1.1, SS.4.A.1.1, and SS.5.A.1.1 ask students to analyze primary and secondary sources. This job also supports geography, space history, and Florida history.',
        '<strong>ELA (Florida B.E.S.T.):</strong> reading informational text for key details and text-dependent questions; citing evidence; and writing a short friendly/informative letter. This job is written at grade 4 complexity, with supports for grade 3 and extension opportunities for grade 5.',
        '<strong>Sensitive content:</strong> The job uses a fictional child at a space launch. It does not portray traumatic events. If you extend the game, review additional historical content with educators and use age-appropriate, multi-perspective framing.',
        '<strong>Extension:</strong> Ask students to compare Nia’s letter with a launch drawing or a map, write a second letter from a different point of view (such as a mission control worker), or add another artifact to the exhibit.'
      ],
      nextLabel: 'Continue to The Moon Landing',
      final: false
    }
  };

  const moon = {
    id: 'moon',
    icon: 'moon',
    number: 2,
    title: 'The Moon Landing Letter',
    shortTitle: 'The Moon Landing',
    date: 'July 20, 1969',
    meta: 'Titusville, Florida • 1969',
    letterMeta: 'Titusville, Florida • 1969',
    letterParagraphs: [
      'Dear Chronical Post Office,',
      'My name is Nia. I am ten years old. I live in Titusville, Florida, near the Kennedy Space Center. On July 20, 1969, the Apollo 11 lunar module landed on the moon. Two astronauts walked on the moon. My whole family watched the landing and the first steps on a small black-and-white television. The sky was black, the moon was gray, and the astronauts were moving slowly. I want to write to my cousin Eli in Ohio about it, but I am not sure what to say. Can you help me?',
      'Nia'
    ],
    briefing: {
      kicker: 'A new level',
      h1: 'The letter from the moon',
      paragraphs: [
        'Pip found a new letter stuck in the time sorter. It is from Nia, a girl in Titusville, Florida, in 1969. She watched the Apollo 11 lunar module land on the moon and two astronauts walk on the surface. She wants to write to her cousin Eli, but she is not sure what to say.',
        'Your job: read the letter, investigate three sources, and help Nia write a short letter to Eli. Then add the letter to the museum.'
      ],
      checklist: ['Read Nia’s letter.', 'Investigate a letter, a lunar module drawing, and a mission map.', 'Write a short letter and a museum label.'],
      historianNote: 'Nia is fictional. The moon landing was a real event on July 20, 1969. The drawing and map are based on real kinds of sources from the mission.',
      pipLine: '“I am a clockwork pocket watch and the Chronical Post Office’s courier coach. Today’s job is the moon landing. You can do it.”',
      buttonLabel: 'Read Nia’s letter'
    },
    write: {
      h2: 'What the sources tell us',
      h1: 'Help Nia write to Eli',
      intro: 'Write a short letter. A good letter tells Eli what happened on the moon and uses one fact from your sources.',
      facts: [
        { num: 1, text: '<strong>Nia wants to write to her cousin.</strong> She lives in Titusville; Eli lives in Ohio.' },
        { num: 2, text: '<strong>The lunar module landed on the moon.</strong> It touched down in the Sea of Tranquility on July 20, 1969.' },
        { num: 3, text: '<strong>Two astronauts walked on the moon.</strong> Neil Armstrong and Buzz Aldrin took the first steps on the lunar surface.' }
      ],
      wordBank: ['moon','lunar module','Sea of Tranquility','Armstrong','Aldrin','July 20, 1969','walked','cousin'],
      hint: 'Start with “Dear Eli,” then tell him about the moon landing. Include one fact: the lunar module, the two astronauts, or the Sea of Tranquility. End with a closing like “Your friend, Nia.”',
      placeholder: 'Dear Eli,\n\nYou will not believe what happened on the moon. The lunar module landed, and two astronauts walked on the surface.\n\nYour friend,\nNia',
      factPatterns: ['moon','lunar module','sea of tranquility','july 20','armstrong','aldrin','walked','space']
    },
    deliver: {
      kicker: 'Delivery complete',
      h1: 'The letter is on its way',
      lede: 'Nia folds her letter about the moon landing, a postal plane flies toward Ohio, and Eli reads it there. The Post Office can add the letter to the museum.',
      sceneLetter: 'Dear Eli,',
      afterLetter: 'Once Eli reads it, the letter becomes an artifact. You will write a museum label for it.',
      buttonLabel: 'Add the letter to the museum'
    },
    museum: {
      h1: 'Write a museum label',
      intro: 'A museum label helps visitors understand what the artifact is and why it matters. Write one or two sentences.',
      artifactStamp: 'Artifact 02',
      artifactMeta: 'Letter from Nia • Moon landing, 1969',
      wordBank: ['letter','shows','tells us','moon','lunar module','Sea of Tranquility','astronauts','1969'],
      placeholder: 'This letter tells us how children watched the moon landing in 1969. It shows the lunar module landing at the Sea of Tranquility and two astronauts walking on the moon.',
      labelPatterns: 'letter|artifact|shows|tells|source|moon|lunar module|tranquility|astronaut|1969'
    },
    complete: {
      kicker: 'Exhibit sealed',
      h1: 'The Moon Landing Letter is ready',
      lede: 'Nia’s letter is in the museum case, with a label written by you. The Post Office has a new story about the moon landing.',
      badges: ['Primary source','Drawing + map','My letter','Museum label'],
      certificateKicker: 'Chronical Post Office · Museum Exhibit',
      certificateName: 'The Moon Landing Letter',
      certificateLine: 'This certifies that a junior courier completed the moon landing level: read Nia’s letter, investigated a letter, a drawing, and a map, wrote a reply, and sealed the exhibit.',
      learned: [
        'A <strong>lunar module</strong> was the spacecraft that landed on the moon. It carried the astronauts from the command module to the lunar surface.',
        'The <strong>Sea of Tranquility</strong> is a flat area on the moon where the Apollo 11 lunar module landed on July 20, 1969.',
        'Two astronauts, <strong>Neil Armstrong</strong> and <strong>Buzz Aldrin</strong>, walked on the moon during the Apollo 11 mission.',
        'A <strong>mission map</strong> can show a journey and key places, just as a letter can tell a personal story.'
      ],
      teacherNotes: [
        '<strong>Social studies (Florida B.E.S.T.):</strong> SS.3.A.1.1, SS.4.A.1.1, and SS.5.A.1.1 ask students to analyze primary and secondary sources. This level also supports space history and chronology.',
        '<strong>ELA (Florida B.E.S.T.):</strong> reading informational text for key details and text-dependent questions; citing evidence; and writing a short friendly/informative letter. This level is written at grade 4 complexity, with supports for grade 3 and extension opportunities for grade 5.',
        '<strong>Sensitive content:</strong> The level uses a fictional child at a moon landing. It does not portray traumatic events. If you extend the game, review additional historical content with educators and use age-appropriate, multi-perspective framing.',
        '<strong>Extension:</strong> Ask students to compare Nia’s letter with the lunar module drawing or mission map, write a letter from the point of view of mission control, or add a timeline of the mission to the exhibit.'
      ],
      nextLabel: 'Continue to The Return',
      final: false
    }
  };

  const moonSources = [
    {
      type: 'Primary source • a letter',
      title: 'Nia’s letter about the moon landing',
      media: letterMedia(moon.letterParagraphs, moon.letterMeta),
      caption: 'Written by Nia, age 10, in Titusville, Florida, 1969.',
      question: 'What does Nia want the Post Office to help her do?',
      options: [
        { text: 'Write a letter to her cousin about the moon landing.', correct: true },
        { text: 'Visit the moon in a rocket.', correct: false },
        { text: 'Buy a ticket to the moon.', correct: false }
      ],
      insight: 'Nia wants help writing to her cousin Eli in Ohio. A letter like this is a primary source: a first-hand account from someone who was there.',
      speakText: 'Source 1. Nia’s letter about the moon landing. Titusville, Florida, 1969. ' + moon.letterParagraphs.join(' ') + ' What does Nia want the Post Office to help her do?'
    },
    {
      type: 'A source from the past • a drawing',
      title: 'A lunar module on the moon',
      media: `<div class="source-art">${MOON_LANDING_SVG}</div>`,
      caption: 'A drawing based on 1969 photographs of the Apollo 11 lunar module at Tranquility Base. The module landed on July 20, 1969.',
      question: 'What does the lunar module drawing show?',
      options: [
        { text: 'A spacecraft landing on the moon.', correct: true },
        { text: 'A train at a station.', correct: false },
        { text: 'A ship at sea.', correct: false }
      ],
      insight: 'The lunar module was the spacecraft that landed on the moon. Two astronauts walked on the moon on July 20, 1969. The landing site was the Sea of Tranquility.',
      speakText: 'Source 2. A lunar module on the moon. A drawing based on 1969 photographs of the Apollo 11 lunar module at Tranquility Base. The module landed on July 20, 1969. What does the lunar module drawing show?'
    },
    {
      type: 'A source from the past • a map',
      title: 'The Apollo 11 mission map',
      media: `<div class="source-art">${MOON_MAP_SVG}</div>`,
      caption: 'A map of the Apollo 11 journey from Earth to the moon and back, with the landing site at the Sea of Tranquility.',
      question: 'What does the mission map show?',
      options: [
        { text: 'The route from Earth to the moon and the landing site.', correct: true },
        { text: 'A railroad across Florida.', correct: false },
        { text: 'A ship route across the Pacific.', correct: false }
      ],
      insight: 'The map shows the Apollo 11 journey: launch from Earth, the trip to the moon, the lunar module landing at the Sea of Tranquility, and the return trip. The mission lasted about eight days.',
      speakText: 'Source 3. The Apollo 11 mission map. A map of the Apollo 11 journey from Earth to the moon and back, with the landing site at the Sea of Tranquility. What does the mission map show?'
    }
  ];
  moon.sources = moonSources;
  moon.letterText = moon.letterParagraphs.join(' ');

  const ret = {
    id: 'return',
    icon: 'capsule',
    number: 3,
    title: 'The Return Letter',
    shortTitle: 'The Return',
    date: 'July 24, 1969',
    meta: 'Titusville, Florida • 1969',
    letterMeta: 'Titusville, Florida • 1969',
    letterParagraphs: [
      'Dear Chronical Post Office,',
      'My name is Nia. I am ten years old. I live in Titusville, Florida. On July 24, 1969, the Apollo 11 astronauts came home. Their capsule splashed down in the Pacific Ocean, and a recovery ship waited nearby. My family watched the news and cheered when they heard the crew was safe. I want to write to my cousin Eli in Ohio about the return, but I am not sure what to say. Can you help me?',
      'Nia'
    ],
    briefing: {
      kicker: 'A new level',
      h1: 'The letter from the return',
      paragraphs: [
        'Pip found a new letter stuck in the time sorter. It is from Nia, a girl in Titusville, Florida, in 1969. The Apollo 11 crew had finished their moon mission and was coming home. Their capsule splashed down in the Pacific, and a recovery ship waited nearby. Nia wants to write to her cousin Eli about the return, but she is not sure what to say.',
        'Your job: read the letter, investigate three sources, and help Nia write a short letter to Eli. Then add the letter to the museum.'
      ],
      checklist: ['Read Nia’s letter.', 'Investigate a letter, a splashdown drawing, and a recovery map.', 'Write a short letter and a museum label.'],
      historianNote: 'Nia is fictional. The Apollo 11 crew returned to Earth on July 24, 1969. The splashdown was in the Pacific Ocean near Hawaii. The drawing and map are based on real kinds of sources from the mission.',
      pipLine: '“I am a clockwork pocket watch and the Chronical Post Office’s courier coach. Today’s job is the return. You can do it.”',
      buttonLabel: 'Read Nia’s letter'
    },
    write: {
      h2: 'What the sources tell us',
      h1: 'Help Nia write to Eli',
      intro: 'Write a short letter. A good letter tells Eli how the crew came home and uses one fact from your sources.',
      facts: [
        { num: 1, text: '<strong>Nia wants to write to her cousin.</strong> She lives in Titusville; Eli lives in Ohio.' },
        { num: 2, text: '<strong>The capsule splashed down in the Pacific.</strong> The Apollo 11 crew returned to Earth on July 24, 1969.' },
        { num: 3, text: 'A recovery ship waited nearby. Ships and helicopters helped the crew after the capsule reached the ocean.' }
      ],
      wordBank: ['splashdown','Pacific','recovery ship','capsule','parachute','July 24, 1969','safe','cousin'],
      hint: 'Start with “Dear Eli,” then tell him about the crew’s return. Include one fact: the splashdown, the Pacific Ocean, or the recovery ship. End with a closing like “Your friend, Nia.”',
      placeholder: 'Dear Eli,\n\nYou will not believe how the Apollo 11 crew came home. Their capsule splashed down in the Pacific, and a recovery ship waited nearby.\n\nYour friend,\nNia',
      factPatterns: ['splashdown','pacific','recovery ship','capsule','parachute','july 24','safe','space']
    },
    deliver: {
      kicker: 'Delivery complete',
      h1: 'The letter is on its way',
      lede: 'Nia folds her letter about the crew’s return, a postal plane flies toward Ohio, and Eli reads it there. The Post Office can add the letter to the museum.',
      sceneLetter: 'Dear Eli,',
      afterLetter: 'Once Eli reads it, the letter becomes an artifact. You will write a museum label for it.',
      buttonLabel: 'Add the letter to the museum'
    },
    museum: {
      h1: 'Write a museum label',
      intro: 'A museum label helps visitors understand what the artifact is and why it matters. Write one or two sentences.',
      artifactStamp: 'Artifact 03',
      artifactMeta: 'Letter from Nia • Return, 1969',
      wordBank: ['letter','shows','tells us','splashdown','Pacific','recovery ship','capsule','1969'],
      placeholder: 'This letter tells us how children followed the Apollo 11 crew’s return in 1969. It shows the capsule splashing down in the Pacific and the recovery ship arriving.',
      labelPatterns: 'letter|artifact|shows|tells|source|splashdown|pacific|recovery ship|capsule|parachute|1969'
    },
    complete: {
      kicker: 'Series complete',
      h1: 'The Launch Day Letter series is complete',
      lede: 'Nia’s return letter is in the museum case, with a label written by you. The Chronical Post Office has a three-part story about Florida’s space age: launch, moon landing, and return.',
      badges: ['Primary source','Map + drawing','My letter','Museum label'],
      certificateKicker: 'Chronical Post Office · Museum Exhibit',
      certificateName: 'The Launch Day Letter series',
      certificateLine: 'This certifies that a junior courier completed the three-level series: read Nia’s letters, investigated sources for the launch, moon landing, and return, wrote three replies, and sealed the exhibits.',
      learned: [
        'The <strong>Apollo 11 mission</strong> had three main moments: the launch on July 16, the moon landing on July 20, and the crew’s return on July 24, 1969.',
        'A <strong>lunar module</strong> landed on the moon, and a <strong>command capsule</strong> splashed down in the Pacific as the crew came home.',
        'A <strong>recovery ship</strong> and helicopters waited near the splashdown site to help the crew.',
        'Letters, drawings, and maps are different kinds of sources. Used together, they can build a fuller story.'
      ],
      teacherNotes: [
        '<strong>Social studies (Florida B.E.S.T.):</strong> SS.3.A.1.1, SS.4.A.1.1, and SS.5.A.1.1 ask students to analyze primary and secondary sources. The three-level series also supports chronology, space history, geography, and Florida history.',
        '<strong>ELA (Florida B.E.S.T.):</strong> reading informational text for key details and text-dependent questions; citing evidence; and writing short friendly/informative letters. The series is written at grade 4 complexity, with supports for grade 3 and extension opportunities for grade 5.',
        '<strong>Sensitive content:</strong> The series uses fictional children at real space-mission moments. It does not portray traumatic events. If you extend the game, review additional historical content with educators and use age-appropriate, multi-perspective framing.',
        '<strong>Extension:</strong> Ask students to build a three-part timeline, write a letter from the point of view of a recovery ship crew member, or compare Nia’s three letters with a primary-source photograph or map.'
      ],
      nextLabel: 'Play the series again',
      final: true
    }
  };

  const retSources = [
    {
      type: 'Primary source • a letter',
      title: 'Nia’s letter about the return',
      media: letterMedia(ret.letterParagraphs, ret.letterMeta),
      caption: 'Written by Nia, age 10, in Titusville, Florida, 1969.',
      question: 'What does Nia want the Post Office to help her do?',
      options: [
        { text: 'Write a letter to her cousin about the crew’s return.', correct: true },
        { text: 'Launch a rocket to the moon.', correct: false },
        { text: 'Buy a ticket to the Pacific Ocean.', correct: false }
      ],
      insight: 'Nia wants help writing to her cousin Eli in Ohio. A letter like this is a primary source: a first-hand account from someone who was there.',
      speakText: 'Source 1. Nia’s letter about the return. Titusville, Florida, 1969. ' + ret.letterParagraphs.join(' ') + ' What does Nia want the Post Office to help her do?'
    },
    {
      type: 'A source from the past • a drawing',
      title: 'A capsule splashing down in the Pacific',
      media: `<div class="source-art">${SPLASHDOWN_SVG}</div>`,
      caption: 'A drawing based on 1969 photographs and mission reports of the Apollo 11 command capsule splashing down in the Pacific Ocean.',
      question: 'What does the splashdown drawing show?',
      options: [
        { text: 'A spacecraft floating in the ocean after a parachute descent.', correct: true },
        { text: 'A train arriving at a station.', correct: false },
        { text: 'A rocket launching from a pad.', correct: false }
      ],
      insight: 'The command capsule splashed down in the Pacific Ocean on July 24, 1969. A parachute slowed its final descent, and recovery ships and helicopters waited nearby.',
      speakText: 'Source 2. A capsule splashing down in the Pacific. A drawing based on 1969 photographs and mission reports of the Apollo 11 command capsule splashing down in the Pacific Ocean. What does the splashdown drawing show?'
    },
    {
      type: 'A source from the past • a map',
      title: 'The Apollo 11 recovery area map',
      media: `<div class="source-art">${RECOVERY_MAP_SVG}</div>`,
      caption: 'A map of the Pacific recovery area near Hawaii, showing the capsule splashdown site and the recovery ship.',
      question: 'What does the recovery map show?',
      options: [
        { text: 'The Pacific splashdown area and the recovery ship.', correct: true },
        { text: 'A railroad across Florida.', correct: false },
        { text: 'A route from Earth to the moon.', correct: false }
      ],
      insight: 'The map shows the Pacific recovery area near Hawaii, the capsule splashdown site, and the recovery ship that helped the crew after splashdown.',
      speakText: 'Source 3. The Apollo 11 recovery area map. A map of the Pacific recovery area near Hawaii, showing the capsule splashdown site and the recovery ship. What does the recovery map show?'
    }
  ];
  ret.sources = retSources;
  ret.letterText = ret.letterParagraphs.join(' ');

  const LEVELS = [launch, moon, ret];

  const defaultState = () => ({
    screen: 'title',
    levelIndex: 0,
    sourceIndex: 0,
    answers: {},
    correct: {},
    letter: '',
    letterChecked: false,
    label: '',
    labelChecked: false,
    hintOpen: false,
    completedLevels: [],
    seriesComplete: false,
    updatedAt: 0
  });

  let state = loadState();

  const currentLevel = () => LEVELS[state.levelIndex] || LEVELS[0];

  const app = document.getElementById('app');

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaultState();
      const isLegacy = parsed.levelIndex === undefined;
      const completedLevels = Array.isArray(parsed.completedLevels)
        ? parsed.completedLevels
        : (parsed.completed ? [0] : []);
      const levelIndex = Number.isInteger(parsed.levelIndex)
        ? parsed.levelIndex
        : (parsed.completed ? 1 : 0);
      const screen = isLegacy ? 'title' : (parsed.screen || 'briefing');
      return {
        ...defaultState(),
        ...parsed,
        levelIndex,
        completedLevels,
        seriesComplete: Boolean(parsed.seriesComplete),
        screen,
        answers: parsed.answers || {},
        correct: parsed.correct || {}
      };
    } catch (error) {
      return defaultState();
    }
  }

  function saveState() {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      // Storage can be unavailable in private browsing; the game still runs in memory.
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character]));
  }

  function todayLabel() {
    return new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  function letterBodyHtml(paragraphs) {
    return paragraphs.map((text, index) => {
      const isSignOff = index === paragraphs.length - 1;
      return `<p${isSignOff ? ' class="sign-off"' : ''}>${escapeHtml(text)}</p>`;
    }).join('');
  }

  function letterHtml() {
    return letterBodyHtml(LETTER_PARAGRAPHS);
  }

  function letterHtmlFor(level) {
    return letterBodyHtml(level.letterParagraphs);
  }

  function lessonTop(step, label) {
    const L = currentLevel();
    return `
      <div class="lesson-top">
        <p class="step-counter">Step ${step} of 4 · ${label}</p>
        <p class="job-meta">${L.meta}</p>
      </div>
    `;
  }

  function render(focusSelector = null) {
    const screen = screens[state.screen] || screens.title;
    app.innerHTML = screen();
    saveState();

    if (focusSelector) {
      const focusElement = app.querySelector(focusSelector);
      if (focusElement) focusElement.focus();
      return;
    }

    const heading = app.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  const screens = {
    title: renderTitle,
    briefing: renderBriefing,
    letter: renderLetter,
    source: renderSource,
    write: renderWrite,
    deliver: renderDeliver,
    museum: renderMuseum,
    complete: renderComplete
  };

  if (!screens[state.screen]) state = defaultState();

  function renderTitle() {
    const hasProgress = state.completedLevels.length > 0 || state.levelIndex > 0;
    const hasResume = !state.seriesComplete && hasProgress;
    const levelItems = LEVELS.map((level, index) => {
      const done = state.completedLevels.includes(index);
      const current = !state.seriesComplete && index === state.levelIndex && !done;
      const next = !state.seriesComplete && index === state.levelIndex + 1 && !done;
      const status = done ? 'Complete' : current ? 'Current' : next ? 'Up next' : 'Locked';
      return `
        <div class="level-item ${done ? 'is-done' : ''} ${current ? 'is-current' : ''}">
          <span class="level-icon">${LEVEL_ICONS[level.icon]}</span>
          <span class="level-copy"><span class="level-number">Level ${level.number} of ${LEVELS.length}</span><strong>${level.shortTitle}</strong><span class="level-status">${status}</span></span>
        </div>`;
    }).join('');
    return `
      <section class="screen title-screen">
        <div class="title-art">${ROCKET_SVG}</div>
        <div class="title-copy">
          <p class="kicker">A time-travel history game</p>
          <h1>The Chronical Post Office</h1>
          <p class="lede">Read a letter from the past. Investigate three sources. Help Nia write to her cousin — then do it again at the moon landing and on the return. Put each letter in a museum case.</p>
        </div>
        <div class="job-card">
          <div class="job-card-top"><span>Levels 1–3</span><span>Florida, 1969</span></div>
          <h2>The Launch Day Letter</h2>
          <p>Three levels · About 20–25 minutes · Grades 3–5 · Social studies, reading, and writing</p>
        </div>
        <div class="level-strip" aria-label="Level progress">${levelItems}</div>
        <div class="title-actions">
          ${state.seriesComplete
            ? `<button class="button button-brass button-large" type="button" data-action="play-again">Play the series again</button>
               <button class="button button-ghost button-large" type="button" data-action="restart">Start over</button>`
            : hasResume
              ? `<button class="button button-brass button-large" type="button" data-action="resume">Resume</button>
                 <button class="button button-ghost button-large" type="button" data-action="restart">Start over</button>`
              : `<button class="button button-brass button-large" type="button" data-action="start">Start the series</button>`}
        </div>
        <details class="how-to">
          <summary>How to play</summary>
          <p>You are a junior courier for a secret mail service that runs between moments. Each level gives you a letter from the past, sources to investigate, and a short writing task. There are no timers and no permanent fails.</p>
          <ul>
            <li>Read the letter and the sources.</li>
            <li>Answer a short question for each source.</li>
            <li>Write a letter or a museum label using what you learned.</li>
            <li>Finish all three levels to complete the series.</li>
          </ul>
        </details>
      </section>
    `;
  }

  function renderBriefing() {
    const L = currentLevel();
    const b = L.briefing;
    return `
      <section class="screen">
        ${lessonTop(1, 'Read the letter')}
        <div class="panel briefing-grid">
          <div>
            <p class="kicker">${b.kicker}</p>
            <h1>${b.h1}</h1>
            ${b.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join('')}
            <ul class="briefing-checklist">
              ${b.checklist.map((item) => `<li><span>${item}</span></li>`).join('')}
            </ul>
            <p class="small muted"><strong>Historian’s note:</strong> ${b.historianNote}</p>
            <button class="button button-primary button-large" type="button" data-action="open-letter">${b.buttonLabel}</button>
          </div>
          <aside class="pip-card">
            ${PIP_SVG}
            <p class="pip-name">Pip</p>
            <p class="pip-line">${b.pipLine}</p>
          </aside>
        </div>
      </section>
    `;
  }

  function renderLetter() {
    const L = currentLevel();
    return `
      <section class="screen">
        ${lessonTop(1, 'Read the letter')}
        <div class="letter-layout">
          <article class="letter-paper">
            <p class="letter-meta">${L.letterMeta}</p>
            <div class="letter-body">${letterHtmlFor(L)}</div>
          </article>
          <aside class="side-note">
            <p class="kicker">A primary source</p>
            <h1>Why this letter matters</h1>
            <p>A primary source is a first-hand account from the past. A letter written by someone who was there can tell us what life was like — what people noticed, worried about, and wanted to say.</p>
            <button class="text-link" type="button" data-action="speak" data-text="${escapeHtml(L.letterText)}">Read the letter aloud</button>
            <button class="button button-brass" type="button" data-action="start-sources">Investigate ${L.sources.length} sources</button>
          </aside>
        </div>
      </section>
    `;
  }

  function renderSource() {
    const L = currentLevel();
    const index = state.sourceIndex;
    const source = L.sources[index];
    const isCorrect = state.correct[index] === true;
    const chosen = state.answers[index];

    const options = source.options.map((option, optionIndex) => {
      let classes = 'option';
      if (chosen === optionIndex && !isCorrect) classes += ' is-wrong';
      return `
        <button class="${classes}" type="button" data-action="answer" data-index="${index}" data-option="${optionIndex}">
          <span class="key">${String.fromCharCode(65 + optionIndex)}</span>
          <span>${escapeHtml(option.text)}</span>
        </button>
      `;
    }).join('');

    const feedback = isCorrect
      ? `
        <div class="feedback is-correct" role="status" tabindex="-1">
          <span class="stamp-badge is-correct">Verified</span>
          <strong>That’s right.</strong>
          <p>${source.insight}</p>
        </div>
        ${index === L.sources.length - 1
          ? `<button class="button button-primary button-large" type="button" data-action="go-write" style="margin-top:1rem;">Write Nia’s letter</button>`
          : `<button class="button button-primary button-large" type="button" data-action="next-source" style="margin-top:1rem;">Next source →</button>`}
      `
      : `
        <div class="options">${options}</div>
        ${chosen !== undefined ? `
          <div class="feedback is-wrong" role="status" tabindex="-1">
            <span class="stamp-badge is-wrong">Not quite</span>
            <strong>Try again.</strong>
            <p>Look again at the source. What is the most important thing it shows or says?</p>
          </div>
        ` : ''}
      `;

    return `
      <section class="screen">
        ${lessonTop(2, 'Investigate sources')}
        <div class="panel source-card">
          <div class="source-top">
            <span>Source ${index + 1} of ${L.sources.length}</span>
            <span class="source-type">${source.type}</span>
          </div>
          <div class="source-body">
            <h1>${source.title}</h1>
            ${source.media}
            <p class="source-caption">${source.caption}</p>
            <div class="question-block">
              <h2>${source.question}</h2>
              ${feedback}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderWrite() {
    const L = currentLevel();
    const w = L.write;
    const success = state.letterChecked === true;
    const feedback = success
      ? `<div class="feedback is-correct" role="status" tabindex="-1">
           <span class="stamp-badge is-correct">Posted</span>
           <strong>Your letter is ready.</strong>
           <p>You used a greeting, a fact from the sources, and a closing. You can deliver it now.</p>
         </div>`
      : '';

    return `
      <section class="screen">
        ${lessonTop(3, 'Write the letter')}
        <div class="write-layout">
          <aside class="panel">
            <h2>${w.h2}</h2>
            <p class="small muted">Use at least one fact from your investigation. You do not need every detail.</p>
            <ul class="source-facts">
              ${w.facts.map((fact) => `<li><span class="fact-num">${fact.num}</span><span>${fact.text}</span></li>`).join('')}
            </ul>
            <div class="word-bank" aria-label="Word bank">
              ${w.wordBank.map((word) => `<span>${word}</span>`).join('')}
            </div>
            <button class="text-link" type="button" data-action="toggle-hint" aria-expanded="${state.hintOpen ? 'true' : 'false'}">Need a hint?</button>
            <div id="write-hint" class="hint-box" ${state.hintOpen ? '' : 'hidden'}>
              ${w.hint}
            </div>
          </aside>
          <div class="panel write-paper">
            <h1>${w.h1}</h1>
            <p>${w.intro}</p>
            <label for="letter">Your letter</label>
            <textarea id="letter" name="letter" rows="9" placeholder="${escapeHtml(w.placeholder)}">${escapeHtml(state.letter)}</textarea>
            <div id="write-feedback" class="feedback-area" aria-live="polite" tabindex="-1">${feedback}</div>
            <div class="row" style="margin-top:1rem;">
              <button class="button button-primary" type="button" data-action="check-letter">Check my letter</button>
              <button class="button button-ghost" type="button" data-action="clear-letter">Clear</button>
            </div>
            ${success ? `<button class="button button-brass button-large" type="button" data-action="deliver" style="margin-top:1rem;">Deliver the letter</button>` : ''}
          </div>
        </div>
      </section>
    `;
  }

  function renderDeliver() {
    const L = currentLevel();
    const d = L.deliver;
    return `
      <section class="screen">
        ${lessonTop(4, 'Build the exhibit')}
        <div class="panel deliver-card">
          <p class="kicker">${d.kicker}</p>
          <h1>${d.h1}</h1>
          <p class="lede">${d.lede}</p>
          <div class="deliver-scene" aria-hidden="true">
            <div class="deliver-track">
              <div class="deliver-train">${MINI_PLANE_SVG}</div>
              <div class="deliver-letter">${d.sceneLetter}</div>
            </div>
          </div>
          <p>${d.afterLetter}</p>
          <button class="button button-primary button-large" type="button" data-action="to-museum">${d.buttonLabel}</button>
        </div>
      </section>
    `;
  }

  function renderMuseum() {
    const L = currentLevel();
    const m = L.museum;
    const success = state.labelChecked === true;
    const feedback = success
      ? `<div class="feedback is-correct" role="status" tabindex="-1">
           <span class="stamp-badge is-correct">Label accepted</span>
           <strong>Your label is ready.</strong>
           <p>A good label tells visitors what the artifact is and why it matters.</p>
         </div>`
      : '';

    return `
      <section class="screen">
        ${lessonTop(4, 'Build the exhibit')}
        <div class="museum-grid">
          <div class="museum-case">
            <div class="museum-glass"></div>
            <div class="artifact">
              <span class="artifact-stamp">${m.artifactStamp}</span>
              <p class="artifact-meta">${m.artifactMeta}</p>
              <div class="artifact-letter">${letterHtmlFor(L)}</div>
            </div>
          </div>
          <div class="panel museum-label">
            <h1>${m.h1}</h1>
            <p>${m.intro}</p>
            <label for="label">Your label</label>
            <textarea id="label" rows="5" placeholder="${escapeHtml(m.placeholder)}">${escapeHtml(state.label)}</textarea>
            <div class="word-bank" aria-label="Word bank">
              ${m.wordBank.map((word) => `<span>${word}</span>`).join('')}
            </div>
            <div id="label-feedback" class="feedback-area" aria-live="polite" tabindex="-1">${feedback}</div>
            <div class="row" style="margin-top:1rem;">
              <button class="button button-primary" type="button" data-action="check-label">Check my label</button>
              <button class="button button-ghost" type="button" data-action="clear-label">Clear</button>
            </div>
            ${success ? `<button class="button button-brass button-large" type="button" data-action="seal" style="margin-top:1rem;">Seal the exhibit</button>` : ''}
          </div>
        </div>
      </section>
    `;
  }

  function renderComplete() {
    const L = currentLevel();
    const c = L.complete;
    const isFinal = Boolean(c.final) || state.seriesComplete;
    const badgeClasses = ['badge', 'badge-teal', 'badge-coral', 'badge-purple'];
    const badgeHtml = c.badges.map((badge, index) => `<span class="badge ${badgeClasses[index] || ''}">${badge}</span>`).join('');
    const timeline = isFinal
      ? `<div class="series-timeline" aria-label="Series timeline">
          ${LEVELS.map((level, index) => {
            const done = state.completedLevels.includes(index);
            return `<div class="series-milestone ${done ? 'is-done' : ''}">
              <span class="series-milestone-icon">${LEVEL_ICONS[level.icon]}</span>
              <span class="series-milestone-copy"><strong>Level ${level.number} · ${level.shortTitle}</strong><span>${level.date}</span></span>
            </div>`;
          }).join('')}
        </div>`
      : '';

    return `
      <section class="screen">
        <div class="panel complete-card">
          <div class="complete-head">
            <p class="kicker">${c.kicker}</p>
            <h1>${c.h1}</h1>
            <p class="lede">${c.lede}</p>
          </div>
          <div class="completion-seal" aria-hidden="true"><span>${isFinal ? 'Series<br>complete' : 'Exhibit<br>sealed'}</span></div>
          <div class="badge-row" aria-label="Skills practiced">
            ${badgeHtml}
          </div>
          <div class="museum-case" style="margin-bottom:1.25rem;">
            <div class="museum-glass"></div>
            <div class="artifact">
              <span class="artifact-stamp">${L.museum.artifactStamp}</span>
              <p class="artifact-meta">${L.museum.artifactMeta}</p>
              <div class="artifact-letter">${letterHtmlFor(L)}</div>
            </div>
          </div>
          <div class="label-card">
            <h3>Your museum label</h3>
            <p class="label-text">${escapeHtml(state.label)}</p>
          </div>
          ${timeline}
          <section class="certificate" aria-labelledby="certificate-title">
            <div class="certificate-inner">
              <p class="certificate-kicker">${c.certificateKicker}</p>
              <h3 id="certificate-title">Certificate of Completion</h3>
              <p class="certificate-name">${c.certificateName}</p>
              <p class="certificate-line">${c.certificateLine}</p>
              <div class="certificate-badges" aria-label="Skills practiced">
                ${badgeHtml}
              </div>
              <div class="certificate-footer">
                <span>${isFinal ? 'Series complete' : 'Exhibit sealed'}</span>
                <span class="certificate-date">${escapeHtml(todayLabel())}</span>
              </div>
              <div class="certificate-label">
                <p class="certificate-label-title">Your museum label</p>
                <p class="label-text">${escapeHtml(state.label)}</p>
              </div>
            </div>
          </section>
          <hr class="divider">
          <h3>What we learned</h3>
          <ul class="learned-list">
            ${c.learned.map((item) => `<li>${item}</li>`).join('')}
          </ul>
          <details class="teacher-details">
            <summary>Teacher notes and standards</summary>
            <ul>
              ${c.teacherNotes.map((item) => `<li>${item}</li>`).join('')}
            </ul>
          </details>
          <div class="complete-actions">
            <button class="button button-brass button-large" type="button" data-action="print-certificate">Print certificate</button>
            ${isFinal
              ? `<button class="button button-primary button-large" type="button" data-action="play-again">Play the series again</button>`
              : `<button class="button button-primary button-large" type="button" data-action="next-level">${c.nextLabel}</button>`}
            <button class="button button-ghost button-large" type="button" data-action="title">Back to the post office</button>
          </div>
        </div>
      </section>
    `;
  }

  function answerSource(index, optionIndex) {
    if (state.correct[index]) return;
    const L = currentLevel();
    const option = L.sources[index].options[optionIndex];
    if (!option) return;
    state.answers[index] = optionIndex;
    if (option.correct) state.correct[index] = true;
    saveState();
    render('.feedback.is-correct, .feedback.is-wrong');
  }
  function nextSource() {
    const L = currentLevel();
    if (state.sourceIndex < L.sources.length - 1) {
      state.sourceIndex += 1;
    }
    saveState();
    render();
  }
  function goWrite() {
    state.screen = 'write';
    saveState();
    render('#letter');
  }

  function startSeries() {
    state = defaultState();
    state.screen = 'briefing';
    saveState();
    render();
  }

  function resumeJob() {
    if (state.seriesComplete) {
      state.screen = 'complete';
      saveState();
      render();
      return;
    }
    if (state.completedLevels.includes(state.levelIndex) && state.levelIndex < LEVELS.length - 1) {
      startNextLevel();
      return;
    }
    if (state.completedLevels.includes(state.levelIndex) && state.levelIndex === LEVELS.length - 1) {
      state.screen = 'complete';
      saveState();
      render();
      return;
    }
    if (!screens[state.screen]) state.screen = 'briefing';
    saveState();
    render();
  }

  function resetSeries() {
    state = defaultState();
    state.screen = 'briefing';
    saveState();
    render();
  }

  function startNextLevel() {
    if (state.levelIndex >= LEVELS.length - 1) {
      state.seriesComplete = true;
      state.screen = 'complete';
      saveState();
      render();
      return;
    }
    state.levelIndex += 1;
    state.sourceIndex = 0;
    state.answers = {};
    state.correct = {};
    state.letter = '';
    state.letterChecked = false;
    state.label = '';
    state.labelChecked = false;
    state.hintOpen = false;
    state.screen = 'briefing';
    saveState();
    render();
  }

  function nextLevel() {
    if (state.levelIndex >= LEVELS.length - 1) {
      state.seriesComplete = true;
      state.screen = 'complete';
      saveState();
      render();
      return;
    }
    startNextLevel();
  }
  function checkLetter() {
    const textarea = document.getElementById('letter');
    const text = textarea ? textarea.value : state.letter;
    state.letter = text;
    const result = evaluateLetter(text);
    const feedback = document.getElementById('write-feedback');

    if (result.ok) {
      state.letterChecked = true;
      saveState();
      render('#letter');
      const deliver = document.querySelector('[data-action="deliver"]');
      if (deliver) deliver.focus();
      return;
    }

    state.letterChecked = false;
    saveState();
    if (feedback) {
      feedback.innerHTML = `
        <div class="feedback is-wrong" role="status" tabindex="-1">
          <span class="stamp-badge is-wrong">Not yet</span>
          <strong>Almost there.</strong>
          <p>${result.problems.map(escapeHtml).join(' ')}</p>
        </div>
      `;
      feedback.focus();
    }
  }

  function evaluateLetter(text) {
    const L = currentLevel();
    const value = text.trim();
    if (!value) return { ok: false, problems: ['Write at least a sentence before you check.'] };

    const lower = value.toLowerCase();
    const problems = [];

    if (!lower.includes('dear eli')) {
      problems.push('Start with “Dear Eli,” so Nia’s cousin knows who the letter is for.');
    }

    const factPatterns = L.write.factPatterns;
    if (!factPatterns.some((word) => lower.includes(word))) {
      problems.push(`Add one fact from the sources: ${L.write.factPatterns.slice(0, 4).join(', ')}.`);
    }

    const hasClosing = lower.includes('your friend') || lower.includes('yours truly') || lower.includes('sincerely') || /\bnia\s*$/.test(lower);
    if (!hasClosing) {
      problems.push('Add a closing, such as “Your friend, Nia.”');
    }

    return { ok: problems.length === 0, problems };
  }

  function deliverLetter() {
    state.screen = 'deliver';
    saveState();
    render();
  }

  function checkLabel() {
    const textarea = document.getElementById('label');
    const text = textarea ? textarea.value : state.label;
    state.label = text;
    const result = evaluateLabel(text);
    const feedback = document.getElementById('label-feedback');

    if (result.ok) {
      state.labelChecked = true;
      saveState();
      render();
      const seal = document.querySelector('[data-action="seal"]');
      if (seal) seal.focus();
      return;
    }

    state.labelChecked = false;
    saveState();
    if (feedback) {
      feedback.innerHTML = `
        <div class="feedback is-wrong" role="status" tabindex="-1">
          <span class="stamp-badge is-wrong">Not yet</span>
          <strong>Almost there.</strong>
          <p>${result.problems.map(escapeHtml).join(' ')}</p>
        </div>
      `;
      feedback.focus();
    }
  }

  function evaluateLabel(text) {
    const L = currentLevel();
    const value = text.trim();
    if (!value) return { ok: false, problems: ['Write a label before you check.'] };
    if (value.length < 15) {
      return { ok: false, problems: ['Write a little more — a label should explain what the letter shows or tells us.'] };
    }
    const lower = value.toLowerCase();
    if (!new RegExp(L.museum.labelPatterns).test(lower)) {
      return { ok: false, problems: ['Add a sentence about what the letter is or what it shows — for example, “This letter tells us how children watched the Apollo 11 launch in 1969.”'] };
    }
    return { ok: true, problems: [] };
  }

  function sealExhibit() {
    if (!state.completedLevels.includes(state.levelIndex)) {
      state.completedLevels = [...state.completedLevels, state.levelIndex];
    }
    if (state.levelIndex === LEVELS.length - 1) {
      state.seriesComplete = true;
    }
    state.screen = 'complete';
    saveState();
    render();
  }

  function speak(text) {
    if (!text) return;
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }

  app.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === 'answer') {
      answerSource(Number(trigger.dataset.index), Number(trigger.dataset.option));
      return;
    }

    switch (action) {
      case 'start':
        startSeries();
        break;
      case 'resume':
        resumeJob();
        break;
      case 'restart':
        if (state.screen === 'title') {
          startSeries();
        } else if (window.confirm('Start over? This will erase your current level and the rest of the series.')) {
          resetSeries();
        }
        break;
      case 'open-letter':
        state.screen = 'letter';
        saveState();
        render();
        break;
      case 'start-sources':
        state.screen = 'source';
        state.sourceIndex = 0;
        saveState();
        render();
        break;
      case 'next-source':
        nextSource();
        break;
      case 'go-write':
        goWrite();
        break;
      case 'check-letter':
        checkLetter();
        break;
      case 'clear-letter':
        state.letter = '';
        state.letterChecked = false;
        saveState();
        render('#letter');
        break;
      case 'deliver':
        deliverLetter();
        break;
      case 'to-museum':
        state.screen = 'museum';
        state.labelChecked = false;
        saveState();
        render();
        break;
      case 'check-label':
        checkLabel();
        break;
      case 'clear-label':
        state.label = '';
        state.labelChecked = false;
        saveState();
        render('#label');
        break;
      case 'seal':
        sealExhibit();
        break;
      case 'next-level':
        nextLevel();
        break;
      case 'print-certificate':
        if (typeof window.print === 'function') window.print();
        break;
      case 'play-again':
        startSeries();
        break;
      case 'title':
        state.screen = 'title';
        saveState();
        render();
        break;
      case 'toggle-hint':
        state.hintOpen = !state.hintOpen;
        const hint = document.getElementById('write-hint');
        const hintButton = document.querySelector('[data-action="toggle-hint"]');
        if (hint) hint.hidden = !state.hintOpen;
        if (hintButton) hintButton.setAttribute('aria-expanded', String(state.hintOpen));
        saveState();
        break;
      case 'speak':
        speak(trigger.dataset.text || '');
        break;
      default:
        break;
    }
  });

  app.addEventListener('input', (event) => {
    if (event.target.id === 'letter') {
      state.letter = event.target.value;
      if (state.letterChecked) {
        state.letterChecked = false;
        saveState();
        render('#letter');
      }
    }

    if (event.target.id === 'label') {
      state.label = event.target.value;
      if (state.labelChecked) {
        state.labelChecked = false;
        saveState();
        render('#label');
      }
    }
  });

  const textSizeButton = document.getElementById('text-size');
  const sizeClasses = ['', 'text-large', 'text-xl'];
  let sizeIndex = 0;

  textSizeButton.addEventListener('click', () => {
    sizeIndex = (sizeIndex + 1) % sizeClasses.length;
    document.documentElement.classList.remove('text-large', 'text-xl');
    if (sizeClasses[sizeIndex]) {
      document.documentElement.classList.add(sizeClasses[sizeIndex]);
    }
    textSizeButton.setAttribute('aria-label', sizeIndex === 0 ? 'Increase text size' : 'Increase text size');
  });

  // Render the current screen once the app is ready.
  render();
})();
