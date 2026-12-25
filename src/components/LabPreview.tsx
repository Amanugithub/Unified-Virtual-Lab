import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { Curriculum } from './Curriculum'
import type { Simulation } from '../simulations/catalogue'

// Each drawing has a fixed outline, a highlighted path and a moving subject.
// The last path uses absolute coordinates in the same 180 by 90 space.
type Sketch = [string, string, string, string?]
const sketches: Record<string, Sketch> = {
  'ACT-76': ['M12 14L90 51L168 14M90 51V78', 'M74 62H106V82H74Z', 'M12 14L90 51L168 14'],
  'ACT-77': [
    'M58 35H122V55H58Z',
    'M122 45C174 0 6 0 58 45C6 90 174 90 122 45',
    'M122 45C174 0 6 0 58 45',
  ],
  'ACT-78': ['M46 62V14H134V62M34 75H150', 'M29 25H64M29 36H64M29 47H64', 'M134 74V46'],
  'ACT-79': ['M28 12H60V76H28ZM135 12H150V76H135Z', 'M70 24H126M70 45H126M70 66H126', 'M64 45H130'],
  'ACT-80': ['M16 23H80V66H16ZM112 23H165V66H112Z', 'M85 12V78M107 12V78', 'M79 45H111'],
  'ACT-81': ['M20 15V77M125 9V41M152 45V80', 'M25 26H125M25 63H152', 'M24 26H125L24 63'],
  'ACT-82': ['M30 25H150M30 45H150M30 65H150', 'M53 15V75M90 15V75M127 15V75', 'M150 35H27'],
  'ACT-83': ['M48 11V74H132V11', 'M48 37H132M66 55H80M73 48V62M98 55H112', 'M51 35H131'],
  'ACT-84': [
    'M30 31V77H150V31M56 60V15H124V60',
    'M39 44H142M80 15A10 10 0 1 0 100 15A10 10 0 1 0 80 15',
    'M59 55H122',
  ],
  'ACT-85': [
    'M30 20H150M90 20V76M65 76H115',
    'M30 20L15 52H45ZM150 20L135 52H165Z',
    'M28 20Q90 70 150 20',
  ],
  'ACT-86': ['M38 10V78H143V10', 'M38 49H143M38 22H143', 'M69 70Q83 51 65 28'],
  'ACT-87': [
    'M90 15A30 30 0 1 0 91 15',
    'M90 4V26M90 64V86M50 45H72M108 45H130',
    'M60 45A30 30 0 1 1 120 45',
  ],
  'ACT-88': ['M10 74L166 26', 'M66 12L81 52L126 38Z', 'M21 70L152 30'],
  'ACT-89': ['M22 10V78H163', 'M22 78L150 9M22 54L161 30', 'M22 78L150 9'],
  'ACT-90': ['M15 73V10M15 73H165', 'M15 19L149 73M15 49L114 9', 'M15 73L15 49L53 34L149 73'],
  'ACT-61': ['M15 71H165L30 16V71', 'M54 24l21 9-7 15-21-9Z', 'M34 14L156 64'],
  'ACT-62': ['M90 9A36 36 0 1 1 89 9', 'M90 9V45M90 9H142', 'M90 9A36 36 0 1 1 89.9 9'],
  'ACT-63': [
    'M16 10V78H164',
    'M22 70L46 54H79L106 29H144L159 12',
    'M21 71L45 55H78L105 30H143L158 13',
  ],
  'ACT-64': ['M24 64L154 78M63 68L70 12L122 19L115 74Z', 'M94 43V72', 'M69 66L118 72'],
  'ACT-65': [
    'M47 14H133V76H47ZM66 29H114V61H66Z',
    'M34 30H73M34 41H73M34 52H73M107 34H145M107 49H145',
    'M56 21H124V68H56V21',
  ],
  'ACT-66': ['M15 45H165M90 10V80', 'M89 45a9 9 0 1 0 1 0', 'M18 42Q82 46 48 8'],
  'ACT-67': ['M33 18V72M146 18V72', 'M17 9L46 34L36 36L58 47', 'M37 48Q93 18 141 48'],
  'ACT-68': ['M22 55H55L78 24H104L128 55H158', 'M77 68H104M78 24H104', 'M29 54L82 68L151 54'],
  'ACT-69': [
    'M30 17V70Q90 87 150 70V17',
    'M56 38L72 50M115 35L96 53',
    'M43 39L85 60L125 27L141 56',
  ],
  'ACT-70': ['M37 12V76H143V12', 'M38 40H142M90 8V32', 'M92 11V65'],
  'ACT-71': ['M56 45a34 34 0 1 0 68 0a34 34 0 1 0-68 0', 'M16 70L164 20', 'M16 70L164 20'],
  'ACT-72': [
    'M20 40H162M110 7V80',
    'M21 32Q98 30 100 7M120 78Q125 48 159 48',
    'M21 32Q98 30 100 7',
  ],
  'ACT-73': ['M18 68Q85 80 151 11', 'M51 75L149 24', 'M18 68Q85 80 151 11'],
  'ACT-74': ['M40 12H140L90 78Z', 'M62 41H118', 'M90 76V13'],
  'ACT-75': ['M24 76V11M24 76H159', 'M24 66L153 14', 'M24 66L153 14'],
  'ACT-46': [
    'M55 45a35 35 0 1 0 70 0a35 35 0 1 0 -70 0M90 10V80M55 45H125',
    'M90 45L115 20L148 53M135 51L148 53L146 40',
    'M115 20A35 35 0 1 0 115 70A35 35 0 0 0 115 20',
  ],
  'ACT-47': [
    'M29 25H53V65H29ZM127 25H151V65H127ZM90 7V83',
    'M64 24L110 14L116 65L70 75Z',
    'M65 24L110 14L116 65L70 75Z',
  ],
  'ACT-48': [
    'M85 14H25V74H76M105 14H155V74H97M46 63V83M54 68V78',
    'M84 9V38M99 9V38M76 58V87M97 58V87',
    'M26 74V14H78M109 14H155V74H105',
  ],
  'ACT-49': [
    'M80 46a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M64 34a9 9 0 1 0 18 0a9 9 0 1 0 -18 0',
    'M67 56a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M98 27a10 10 0 1 0 20 0a10 10 0 1 0 -20 0',
    'M35 69C-6 31 148 -6 151 23C165 62 43 94 35 69',
  ],
  'ACT-50': [
    'M22 45H65L65 20L110 45L65 70V45M110 20V70M110 45H158',
    'M25 23H42M33 15V31M134 23H152',
    'M22 45H65L110 45H158',
  ],
  'ACT-51': [
    'M54 65L90 38L122 68M90 38V12',
    'M38 64a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M120 65a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M80 38a10 10 0 1 0 20 0a10 10 0 1 0 -20 0',
    'M45 65L90 38V12L90 38L129 65',
  ],
  'ACT-52': [
    'M22 25Q38 12 55 25T89 25T123 25T157 25M24 30V75H156V30',
    'M59 52Q83 28 110 52Q83 76 59 52L46 42V62Z',
    'M54 66Q38 47 60 36T65 11',
  ],
  'ACT-53': [
    'M55 23L105 9L134 32V68L84 82L55 59ZM55 23L84 45L134 32M84 45V82',
    'M105 9V45L55 59M105 45L134 68',
    'M55 23L105 9L134 32V68L84 82L55 59Z',
  ],
  'ACT-54': [
    'M25 50H155V74H25ZM25 41H77M100 41H155',
    'M72 52L83 62L92 50L104 64L112 51M90 8Q70 35 90 35Q110 35 90 8',
    'M90 10V48L83 60L92 50L104 64',
  ],
  'ACT-55': [
    'M20 55L43 30L66 55L89 30L112 55L135 30L158 55',
    'M43 30V11M89 30V11M135 30V11M66 55V76M112 55V76',
    'M20 55L43 30L66 55L89 30L112 55L135 30L158 55',
  ],
  'ACT-56': [
    'M25 46H153M90 8V82M90 46L143 22',
    'M90 46L66 16M66 16L78 16M66 16V28',
    'M143 22Q105 -16 66 16',
  ],
  'ACT-57': [
    'M31 11H105V78H31ZM31 34H105M31 56H105M55 11V78M80 11V78',
    'M86 48a23 23 0 1 0 46 0a23 23 0 1 0 -46 0M126 65L145 82',
    'M41 22H67V46H91L108 47',
  ],
  'ACT-58': [
    'M30 75V60H50V75M70 75V45H90V75M110 75V22H130V75M19 75H149',
    'M28 49Q69 36 133 9L119 8M133 9L127 20',
    'M28 49Q69 36 133 9',
  ],
  'ACT-59': [
    'M22 72L69 12L152 72ZM69 12V72',
    'M45 72Q44 62 37 54M109 41L69 72L69 12',
    'M22 72L69 12L152 72L22 72',
  ],
  'ACT-60': [
    'M22 46H155M37 46Q80 -20 139 46Q80 112 37 46',
    'M55 28V64M70 19V73M85 14V78M100 17V75M115 24V68',
    'M40 45Q80 -18 136 45Q80 107 40 45',
  ],
  'ACT-31': [
    'M42 45a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M115 45a12 12 0 1 0 24 0a12 12 0 1 0 -24 0M48 45h12m-6 -6v12M121 45h12',
    'M67 45H114M58 57Q90 104 123 57M58 33Q90 -14 123 33',
    'M48 32C40 0 140 0 133 32',
  ],
  'ACT-32': [
    'M70 27q-12 19 0 38t0 -38m14 0q-12 19 0 38t0 -38m14 0q-12 19 0 38t0 -38m14 0q-12 19 0 38t0 -38M70 65H30V17H68M112 65H147V17H111',
    'M74 27a16 16 0 0 1 32 0M90 27l10 -11',
    'M32 47H145H32',
    'box',
  ],
  'ACT-33': [
    'M21 65H159M30 55h39V34H30ZM113 55h35V34H113Z',
    'M42 60h15M123 60h15M81 24l6 9m11 -9 -6 9',
    'M38 44L90 44L147 44',
    'box',
  ],
  'ACT-34': [
    'M34 16V70H157M34 47h12l6 -15 12 30 12 -30 12 30 12 -30 6 15h8',
    'M115 34h25v31h-25Z',
    'M127 46H65H140H127',
    'box',
  ],
  'ACT-35': [
    'M20 18H60Q96 18 105 33H160M20 72H60Q96 72 105 57H160',
    'M21 45H159M22 28H55Q87 28 104 39H159M22 62H55Q87 62 104 51H159',
    'M19 33C101 32 76 43 158 43',
  ],
  'ACT-36': [
    'M42 58L73 30 103 57 133 30M73 30V12M103 57v18',
    'M34 58a8 8 0 1 0 16 0a8 8 0 0 0 -16 0M125 30a8 8 0 1 0 16 0a8 8 0 0 0 -16 0',
    'M42 58L73 30L103 57L133 30',
    'ball',
  ],
  'ACT-37': [
    'M89 45C10 -40 10 130 89 45C168 -40 168 130 89 45',
    'M89 12V78M24 45H155',
    'M89 45C10 130 10 -40 89 45C168 130 168 -40 89 45',
  ],
  'ACT-38': [
    'M28 15h16v17h30v16h32V32h32V15h16v60H28ZM28 48h126M28 62h126M44 32v43M138 32v43M74 48v27M106 48v27',
    'M121 32v43M59 32v43M90 48v27',
    'M36 69H145V23',
    'box',
  ],
  'ACT-39': [
    'M36 30h108M36 60h108M54 16v58M90 16v58M126 16v58',
    'M46 30h16m-8 -8v16M82 60h16m-8 -8v16M118 30h16m-8 -8v16',
    'M54 30L90 30V60H126V30',
  ],
  'ACT-40': [
    'M24 42v31h54V42M102 42v31h54V42M41 60V18H139V60',
    'M64 57V36H116V57M28 55h46M106 55h46',
    'M41 60V18H139V60',
  ],
  'ACT-41': [
    'M51 14L129 76M129 14L51 76M51 14a39 9 0 1 0 78 0a39 9 0 1 0 -78 0M51 76a39 9 0 1 0 78 0a39 9 0 1 0 -78 0',
    'M37 42L130 24 147 38 54 56Z',
    'M71 33Q87 20 109 31Q96 44 71 33',
  ],
  'ACT-42': [
    'M26 45H159M47 10V80M25 45a22 22 0 1 0 44 0a22 22 0 1 0 -44 0',
    'M47 45L62 29H88',
    'M70 45C86 -35 130 125 154 45',
  ],
  'ACT-43': ['M28 15V73H157M41 72Q90 -42 143 72', 'M90 16V73M62 16H118', 'M41 72Q90 -42 143 72'],
  'ACT-44': [
    'M24 27h50v36H24ZM106 27h50v36h-50ZM74 45h32',
    'M94 36l10 9 -10 9M42 52l14 -14M120 51q11 -24 23 0',
    'M20 45H75Q90 18 105 45H158',
  ],
  'ACT-45': [
    'M90 12L40 72H140ZM74 32H106M57 52H123M74 32L106 72M106 32L74 72',
    'M90 12V72M57 52L74 72M123 52L106 72',
    'M90 12L74 32L90 52L106 72',
  ],
  'ACT-01': [
    'M54 74H133 M60 15V74 M60 20h8m-8 12h4m-4 12h8m-8 12h4m-4 12h8',
    'M98 12V66',
    'M98 12Q98 20 98 66Q112 33 125 66Q134 53 142 66',
    'ball',
  ],
  'ACT-02': ['M27 72H156 M70 12V81 M30 15Q83 143 143 10', 'M80 76L146 18', 'M92 67Q116 61 143 10'],
  'ACT-03': [
    'M59 17v46q0 18 18 18t18-18V17M54 16h46 M84 27h10m-6 8h6 M117 30v40',
    'M60 48q9-5 18 0t16 0v17q0 15-17 15t-17-15Z',
    'M120 11Q101 8 77 27V62',
    'drop',
  ],
  'ACT-04': [
    'M40 70L71 20L141 33 M64 26l7-6 1 9M135 26l6 7-9 4',
    'M40 70L141 33l-5 8M141 33l-9-2',
    'M40 70L71 20L141 33',
  ],
  'ACT-05': [
    'M20 45H160 M90 10V80',
    'M20 45C38 4 53 4 70 45S103 86 120 45S147 4 160 45',
    'M20 45C38 4 53 4 70 45S103 86 120 45S147 4 160 45',
  ],
  'ACT-06': [
    'M30 73h120 M40 73V51h20v22m0 0V32h20v41m0 0V19h20v54m0 0V36h20v37m0 0V56h20v17',
    'M50 51L70 32 90 19 110 36 130 56',
    'M50 51L70 32 90 19 110 36 130 56',
  ],
  'ACT-07': [
    'M44 10V73H151 M44 24L146 66 M54 74L121 11',
    'M44 24L90 43L54 73H44Z',
    'M44 73L44 24L90 43L54 73Z',
  ],
  'ACT-08': [
    'M39 23q0-7 7-7h39q7 0 7 7v39q0 7-7 7H46q-7 0-7-7Z M52 29h1m13 13h1m13 13h1 M82 70l38 8q6 1 7-5l9-39q1-5-5-6l-31-7 M104 36h1m13 23h1',
    'M53 56h1M79 29h1',
    'M23 42Q49 1 66 42T112 47',
    'die',
  ],
  'ACT-09': [
    'M20 74H161 M145 73V45l16 6-16 6',
    'M28 72Q86 -42 145 72',
    'M28 72Q86 -42 145 72',
    'ball',
  ],
  'ACT-10': [
    'M41 23h74v39q0 13-13 13H54q-13 0-13-13ZM115 34h8q26 12-8 25 M57 12q-6 5 0 9m14-9q-6 5 0 9',
    'M43 47q16-6 35 0t35 0 M90 12v44',
    'M65 60Q59 47 69 36T69 9',
  ],
  'ACT-11': [
    'M30 17v58h120V17M31 46q15-5 30 0t30 0t30 0t28 0',
    'M68 24h44v37H68Z M90 75V48l-6 6m6-6 6 6',
    'M90 20V64Q90 10 90 43',
    'box',
  ],
  'ACT-12': [
    'M47 15v62h86V15 M90 7v18 M50 53l5 3m60 7h1m-36-8h1m14 14h1',
    'M49 25h82v8H49Z',
    'M56 70L107 39L124 68L66 42L92 68',
  ],
  'ACT-13': [
    'M35 74h110 M35 46h110 M35 27h110 M35 14h110',
    'M66 15v57l-6-7m6 7 6-7 M82 57q5-16 10 0t10 0t10 0t10 0t10 0',
    'M66 14V72H66',
  ],
  'ACT-14': [
    'M26 32h124l-9-8 M154 58H30l9 8 M47 17h7m67 56h7',
    'M52 45h6m64 0h6',
    'M26 32H145Q167 45 145 58H32Q9 45 26 32',
  ],
  'ACT-15': [
    'M42 27v50h96V27 M58 53V12h64v41M74 8v8m-4-4h8m24 0h8',
    'M43 37h94M56 25h6v39h-6ZM119 25h6v39h-6Z',
    'M65 45Q85 73 115 52',
  ],
  'ACT-16': [
    'M32 74H150 M37 12V76 M48 74V63h17v11m0-11v-9h17v20m0-20V42h17v32m0-32V26h17v48',
    'M37 68Q103 53 128 8',
    'M37 68Q103 53 128 8',
  ],
  'ACT-17': [
    'M51 11V50a39 32 0 0 0 78 0V11 M66 11v39a24 17 0 0 0 48 0V11 M138 20h9m-9 26h9',
    'M58 47V50a32 24 0 0 0 64 0V22',
    'M58 47V50a32 24 0 0 0 64 0V22',
  ],
  'ACT-18': [
    'M27 72H151 M36 72V58h22V46h22V36h22V26h22V16h22',
    'M37 57L59 45L81 35L103 25L125 15',
    'M36 58H58V46H80V36H102V26H124V16',
  ],
  'ACT-19': [
    'M25 27H58 M25 60H58 M58 16H78A27 27 0 0 1 78 70H58Z M105 43H150',
    'M148 34a9 9 0 1 0 .01 0',
    'M25 27H63Q80 28 86 43H148',
  ],
  'ACT-20': [
    'M25 13V74H151 M28 44H57V74 M58 59H94V74',
    'M28 14Q45 68 146 69',
    'M28 14Q45 68 146 69',
  ],
  'ACT-21': ['M90 8V82 M32 66V21L73 66Z', 'M148 66V21L107 66Z', 'M32 21Q90 7 148 21', 'triangle'],
  'ACT-22': [
    'M44 66V27H83V66Z M64 27V66 M44 47H83',
    'M90 66L110 21H152L132 66Z M111 66L131 21 M100 44H142',
    'M44 27L110 21L152 21L132 66L90 66Z',
    'box',
  ],
  'ACT-23': ['M25 67H154 M49 11V80 M36 17L145 72', 'M35 76L141 11', 'M36 17L91 45L141 11'],
  'ACT-24': [
    'M19 66H161 M36 73l-6 6m24-6-6 6m24-6-6 6m24-6-6 6m24-6-6 6m24-6-6 6 M61 65V31H107V65',
    'M107 46h42l-7-7m7 7-7 7 M61 50H33l7-7m-7 7 7 7',
    'M55 24H119',
    'box',
  ],
  'ACT-25': [
    'M40 32V17H72l5 6 6-12 6 12 6-12 6 12 6-6H140V72H40V52M30 33H50 M34 49H46',
    'M140 29a14 14 0 1 1-.1 0M132 36l16 14m-16 0 16-14',
    'M40 31V17H140V72H40V52',
  ],
  'ACT-26': [
    'M36 34V70H146V28 M60 34V56H92V28 M48 11V43 M119 12v29',
    'M38 43H58 M94 41H144 M36 11h24 M96 12h46',
    'M48 43V63H119V41',
  ],
  'ACT-27': [
    'M20 45a70 28 0 1 0 140 0a70 28 0 1 0-140 0',
    'M57 35a10 10 0 1 0 .01 0',
    'M20 45a70 28 0 1 0 140 0a70 28 0 1 0-140 0',
    'ball',
  ],
  'ACT-28': [
    'M42 68H138 M90 15V68 M45 31H135 M45 31L30 55H60Z M135 31L120 55H150Z',
    'M78 68L90 49L102 68Z',
    'M43 45Q77 -12 135 44',
    'ball',
  ],
  'ACT-29': [
    'M34 33a12 12 0 1 0 .01 0 M58 33a12 12 0 1 0 .01 0 M100 18a12 12 0 1 0 .01 0 M141 48a12 12 0 1 0 .01 0',
    'M94 30h12m-6-6v12 M135 60h12',
    'M58 45Q81 11 100 30T141 60',
  ],
  'ACT-30': [
    'M74 7V29L80 38L86 29V7 M69 22h23 M102 37v11l19 27q3 6-5 6H62q-7 0-4-6l19-27V39',
    'M71 60Q90 55 108 60L119 77H60Z',
    'M80 36V65',
    'drop',
  ],
}
export function LabTile({ lab }: { lab: Simulation }) {
  const [moving, play] = useState(false)
  const link = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    if (
      !window.matchMedia?.('(hover: none) and (prefers-reduced-motion: no-preference)').matches ||
      typeof IntersectionObserver === 'undefined'
    )
      return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play(true)
          observer.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    observer.observe(link.current!)
    return () => observer.disconnect()
  }, [])
  const [outline, highlight, track, shape] = sketches[lab.activity] ?? sketches['ACT-05']
  const subject = lab.pairs[0][0]
  const start = () => {
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) play(true)
  }
  return (
    <Link
      to={'/lab/' + lab.id + '/explore'}
      className={'lab-tile ' + subject}
      ref={link}
      data-lab={lab.activity}
      data-moving={moving}
      onPointerEnter={start}
      onPointerLeave={() => play(false)}
      onFocus={start}
      onBlur={() => play(false)}
    >
      <div className="sketch" aria-hidden="true">
        <svg
          viewBox="0 0 180 90"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={outline} />
          <path className="highlight" d={highlight} pathLength="1" />
          <path d={track} strokeDasharray="1 5" opacity=".36" strokeWidth="1.7" />
          <g
            className="traveller"
            stroke="white"
            strokeWidth="1.5"
            transform={
              moving
                ? undefined
                : 'translate(' +
                  track
                    .match(/^M([\d.]+) ([\d.]+)/)!
                    .slice(1)
                    .join(' ') +
                  ')'
            }
          >
            {moving && (
              <animateMotion
                begin="indefinite"
                ref={(el) => {
                  ;(el as SVGAnimationElement | null)?.beginElement?.()
                }}
                dur={lab.activity === 'ACT-01' ? '1.1s' : '1.55s'}
                path={track}
                fill="freeze"
              />
            )}
            {shape === 'drop' ? (
              <path d="M0-8Q-11 6 0 7Q11 6 0-8Z" />
            ) : shape === 'triangle' ? (
              <path d="M-6 6V-6L6 6Z" />
            ) : shape === 'box' || shape === 'die' ? (
              <rect x="-7" y="-7" width="14" height="14" rx="3" />
            ) : (
              <circle r={shape === 'ball' ? 7 : 5.5} />
            )}
            {shape === 'die' && <path d="M-3 -3h.1M0 0h.1M3 3h.1" strokeWidth="2.5" />}
          </g>
        </svg>
        <ArrowUpRight className="tile-open" size={19} />
      </div>
      <div className="tile-body">
        <strong>{lab.title}</strong>
        <span className="topic">{lab.topic}</span>
      </div>
      <div className="tile-foot">
        <Curriculum pairs={lab.pairs} />
        <span className="live-label">Live</span>
      </div>
    </Link>
  )
}
