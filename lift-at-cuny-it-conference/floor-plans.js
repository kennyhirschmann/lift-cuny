const renderSessionMap = (() => {

const floors = {
  campus: {
    label: 'Campus overview',
    zones: [
      ['street59', 18, 42, 450, 34, ['West 59th Street']],
      ['new', 18, 97, 142, 141, ['New Building', '11th Avenue side']],
      ['theaterOrient', 20, 196, 138, 35, ['Theater end →']],
      ['crossing', 160, 144, 168, 49, ['Outdoor crossing', 'Second level']],
      ['haaren', 328, 97, 140, 141, ['Haaren Hall', '10th Avenue side']],
      ['street58', 18, 258, 450, 34, ['West 58th Street']]
    ]
  },
  haarenFourth: {
    label: 'Haaren Hall, fourth floor',
    zones: [
      ['gym', 18, 52, 177, 153, ['4th-floor gym', 'Registration · Lunch', 'Vendor expo']],
      ['corridor', 207, 52, 83, 205, ['Interior', 'hallway']],
      ['interior', 302, 52, 156, 56, []],
      ['hallNorth', 302, 117, 156, 35, ['Interior hallway']],
      ['interiorSouth', 302, 161, 156, 96, []],
      ['interiorWest', 18, 215, 177, 42, []]
    ]
  },
  first: {
    label: 'First floor',
    zones: [
      ['northRooms', 18, 45, 444, 40, ['Classrooms']],
      ['upperLift', 65, 101, 106, 38, ['Elevators']],
      ['writingWorkshops', 280, 101, 182, 38, ['Writing Center workshops']],
      ['mathCenter', 18, 152, 147, 56, ['Math & Science', 'Resource Center']],
      ['hallMain', 174, 152, 288, 56, ['Open hall']],
      ['lowerLift', 65, 220, 106, 42, ['Elevators']],
      ['writingCenter', 270, 220, 140, 41, ['Writing Center']],
      ['southRooms', 18, 268, 444, 28, []],
      ['r171', 260, 268, 80, 28, ['Room 1.71']]
    ]
  },
  lowerSecond: {
    label: 'Lower level L2',
    zones: [
      ['blackBox', 150, 58, 121, 88, ['Black Box', 'Theater · L2.83']],
      ['rL284', 271, 58, 88, 88, ['L2.84']],
      ['rL285', 359, 58, 103, 88, ['Room L2.85']],
      ['hallMain', 23, 147, 439, 54, ['Main corridor']],
      ['cafe', 49, 202, 101, 78, ['Café']],
      ['rL282', 150, 202, 99, 78, ['L2.82']],
      ['rL281', 249, 202, 104, 78, ['L2.81']],
      ['rL280', 353, 202, 109, 78, ['L2.80']]
    ]
  },
  lobby: {
    label: 'Lobby level',
    zones: [
      ['entrance', 294, 42, 86, 82, ['W 59th St', 'entrance']],
      ['theater', 386, 42, 82, 82, ['Theater', 'lobby']],
      ['career', 18, 43, 116, 36, ['Career services']],
      ['elevators', 18, 82, 116, 62, ['Elevators']],
      ['testing', 142, 43, 144, 49, ['Testing labs']],
      ['hallMain', 18, 150, 218, 38, ['Main lobby corridor']],
      ['jayExpress', 18, 194, 109, 44, ['Jay Express']],
      ['classrooms', 135, 194, 101, 30, ['Classrooms']],
      ['elevatorsLower', 18, 244, 106, 48, ['Elevators']],
      ['lecture76', 132, 231, 85, 61, ['Room L.76']],
      ['atrium', 245, 138, 139, 74, ['Kroll Atrium']],
      ['coat', 390, 138, 78, 74, ['Coat', 'check']],
      ['l63', 225, 231, 146, 61, ['Room L.63', 'Lecture hall']],
      ['l61', 379, 231, 89, 61, ['Room L.61']]
    ]
  },
  second: {
    label: 'Second floor',
    zones: [
      ['diningHall', 18, 43, 442, 89, ['Student Dining Hall']],
      ['east', 313, 43, 147, 89, ['Presentation', 'area']],
      ['upperLift', 154, 142, 106, 39, ['Elevators']],
      ['lounge', 332, 133, 128, 44, ['Faculty & Staff', 'Lounge']],
      ['cafeteria', 18, 163, 109, 56, ['Cafeteria']],
      ['hallMain', 134, 187, 235, 36, ['Open foyer / hallway']],
      ['escalators', 374, 179, 86, 23, ['Escalators']],
      ['lowerLift', 154, 228, 106, 41, ['Elevators']],
      ['kitchen', 18, 228, 128, 63, ['Kitchen']],
      ['hallEntry', 374, 204, 86, 22, ['Entry']],
      ['staffDining', 332, 228, 128, 63, ['Faculty & Staff', 'Dining Room']]
    ]
  },
  ninth: {
    label: 'Ninth floor · architectural reference',
    zones: [
      ['unlabeledNorth', 43, 62, 332, 25, []],
      ['unlabeledNW', 43, 87, 73, 72, []],
      ['unlabeledNE', 310, 87, 65, 22, []],
      ['stairNorth', 116, 101, 68, 58, ['Stair A']],
      ['upperLift', 193, 117, 84, 42, ['Elevators']],
      ['hallNorth', 83, 159, 292, 34, ['North corridor']],
      ['hallWest', 83, 193, 36, 88, []],
      ['openArea', 119, 193, 176, 88, ['Central opening']],
      ['unlabeledEast', 295, 193, 80, 88, []],
      ['hallSouth', 83, 281, 292, 32, ['South corridor']],
      ['stairSouth', 116, 313, 68, 51, ['Stair B']],
      ['lowerLift', 193, 313, 84, 42, ['Elevators']],
      ['unlabeledSW', 43, 313, 73, 51, []],
      ['unlabeledSE', 310, 313, 65, 51, []],
      ['unlabeledSouth', 43, 364, 332, 27, []],
      ['estimate', 290, 111, 85, 48, ['Possible', '9.64 area']]
    ]
  },
  sixth: {
    label: 'Sixth floor',
    zones: [
      ['interdisciplinary', 43, 62, 209, 60, ['Interdisciplinary Studies']],
      ['mathNorth', 252, 62, 123, 60, ['Math']],
      ['undergrad', 43, 122, 73, 48, ['Undergrad.', 'Studies']],
      ['stairA', 116, 122, 58, 48, ['Stair A']],
      ['upperLift', 174, 122, 113, 48, ['Elevators']],
      ['hallNorth', 95, 170, 280, 27, ['North corridor']],
      ['hallWest', 95, 197, 35, 70, []],
      ['quad', 130, 197, 105, 70, ['Justice Quad']],
      ['stair', 235, 197, 53, 70, ['Stair J']],
      ['moot', 288, 197, 87, 70, ['Moot Court']],
      ['hallSouth', 95, 267, 280, 28, ['South corridor']],
      ['stairB', 116, 295, 58, 52, ['Stair B']],
      ['lowerLift', 174, 295, 113, 52, ['Elevators']],
      ['mathSouth', 43, 347, 332, 44, ['Math']]
    ]
  }
};

const locations = {
  expo: ['4th-floor gym · Haaren Hall', 'Registration, lunch, and the vendor expo are in the Haaren Hall gym. From the New Building, use the second-level outdoor crossing toward 10th Avenue, then follow signs to the fourth-floor gym.', 'haarenFourth', 'gym'],
  coat: ['Coat check · New Building, lobby level', 'Look for the coat check by the box office, next to the theater lobby near the West 59th Street entrance.', 'lobby', 'coat'],
  crossing: ['Second-level outdoor crossing', 'The outdoor crossing connects the New Building on the 11th Avenue side to Haaren Hall on the 10th Avenue side. On the campus overview, Haaren Hall is to the right of the New Building theater area.', 'campus', 'crossing'],
  court: ['Moot Court · New Building, 6th floor', 'Take either New Building elevator bank to the 6th floor. Moot Court is beside Stair J and overlooks the JayWalk.', 'sixth', 'moot'],
  brightspace: ['Room L.63 · New Building, lobby level', 'From the 59th Street entrance, head into the Kroll Atrium. L.63 is the lecture hall beside L.61.', 'lobby', 'l63'],
  media: ['Room L.61 · New Building, lobby level', 'From the 59th Street entrance, head into the Kroll Atrium. L.61 is the conference center beside L.63.', 'lobby', 'l61'],
  room171: ['Room 1.71 · New Building, first floor', 'Room 1.71 is in the south row of classrooms, across the corridor from the Writing Center.', 'first', 'r171'],
  lab: ['Room L2.72.04 · New Building, lower level L2', 'Take the elevators to lower level L2 and follow the signs for Room L2.72.04 (CLSS Lab). The diagram shows the floor for orientation.', 'lowerSecond', null],
  roomL285: ['Room L2.85 · New Building, lower level L2', 'On lower level L2, follow the main corridor along the 59th Street side. Room L2.85 is immediately past L2.84 when coming from the Black Box Theater.', 'lowerSecond', 'rL285'],
  theater: ['Lobby Level Theater · New Building', 'The theater lobby is next to the 59th Street entrance.', 'lobby', 'theater'],
  dining: ['Student Dining Hall East · New Building, 2nd floor', 'From the theater and atrium side, take the stairs up from the open lobby and continue along the long second-level landing into the New Building. From Haaren Hall, use the second-level crossing. The Faculty & Staff Lounge sits between the open foyer and Student Dining Hall East. The presentation area is the rightmost third of the hall as drawn. The Faculty & Staff Dining Room is a separate room on the south side, across the foyer and escalators.', 'second', 'east'],
  agency: ['Room 9.64 · New Building, 9th floor', 'Take the New Building elevators to the 9th floor. Follow ninth-floor signs for Conference Room 9.64. Look for the 59th Street wing on the north side. Follow the signs for Conference Room 9.64.', 'ninth', 'estimate']
};

const el = id => document.getElementById(id);

function drawZone([id, x, y, width, height, lines], selected) {
  const style = id === selected ? 'selected' : id.startsWith('inferred') ? 'inferred' : id.startsWith('hall') ? 'hallway' : id === 'openArea' ? 'void' : 'landmark';
  const estimate = id === 'estimate' ? ' estimate' : '';
  const center = id === 'diningHall' ? x + 147 : x + width / 2;
  const core = /^stair|^.*[Ll]ift$|^elevators|^escalator/.test(id);
  const top = y + height / 2 - (lines.length - 1) * 8 - (core && height >= 38 ? 8 : 0);
  const labels = lines.map((line, i) => '<text x="' + center + '" y="' + (top + i * 16) + '">' + line.replaceAll('&', '&amp;') + '</text>').join('');
  const symbol = core && height >= 38 ? drawCore(id, x + width / 2, y + height - 12) : '';
  return '<g class="' + style + estimate + '"><rect class="room-shape" x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '"/>' + labels + symbol + '</g>';
}

function drawCore(id, x, y) {
  const shape = id.startsWith('stair')
    ? '<path d="M-11 5H11V-5H-11Z M-7-5V5 M-3-5V5 M1-5V5 M5-5V5 M9-5V5"/>'
    : '<path d="M-14-5h8v10h-8z M-4-5h8v10h-8z M6-5h8v10h-8z M-10-5v10 M0-5v10 M10-5v10"/>';
  return '<g class="plan-symbol" transform="translate(' + x + ' ' + y + ')">' + shape + '</g>';
}

function drawDiningApproach() {
  // The opening in the building outline marks the connection to the long landing.
  return '<path class="footprint" d="M476 158 V33 H10 V303 H476 V244"/>'
    + '<path class="approach-outline" d="M476 158 H635 V244 H476 Z"/>'
    + '<path class="approach-line" d="M490 220 V184 M498 220 V184 M506 220 V184 M514 220 V184"/>'
    + '<text x="554" y="181">Long landing</text>'
    + '<text x="570" y="208">Stairs from lobby</text>'
    + '<text x="555" y="231">↑ to Level 2</text>'
    + '<text x="555" y="269">Open atrium below</text>'
    + '<text x="555" y="292">Toward Haaren Hall →</text>'
    + '<text x="241" y="19">New Building · Level 2</text>';
}

function showLocation(key) {
  const [room, directions, floorId, selected] = locations[key];
  el('plan').hidden = false;
  const floor = floors[floorId];
  const estimated = key === 'agency';
  el('directions').textContent = directions;
  const title = estimated ? 'Ninth-floor schematic based on the SOM architectural drawing, with possible area for Room 9.64' : floor.label + ' schematic, ' + (selected ? 'destination highlighted: ' : 'orientation for ') + room;
  const plan = el('plan-svg');
  const tower = floorId === 'sixth' || floorId === 'ninth';
  plan.setAttribute('viewBox', tower ? '0 0 418 430' : floorId === 'second' ? '0 0 650 320' : '0 0 480 320');
  const orientation = tower
    ? '<text x="209" y="27">W 59th Street · North ↑</text><text x="209" y="411">W 58th Street · South</text>'
    : floorId === 'lowerSecond'
      ? '<text x="240" y="22">W 59th St · North ↑</text><text x="240" y="293">W 58th St · South</text>'
      : '<text x="433" y="22">↑ North</text>';
  const outline = tower
    ? '<rect class="footprint" x="35" y="53" width="348" height="346"/>'
    : '<rect class="footprint" x="10" y="33" width="466" height="270"/>';
  plan.innerHTML = '<title id="svg-title">' + title + '</title>'
    + orientation
    + (floorId === 'second' ? drawDiningApproach() : floorId === 'campus' ? '' : outline)
    + floor.zones.map(zone => drawZone(zone, selected)).join('');
}


const roomKeys = [
  ['Student Dining Hall East','dining'], ['Room 9.64','agency'],
  ['Moot Court','court'], ['Room L.61','media'],
  ['New Building, Lobby Level Theater','theater'], ['Room L.63','brightspace'],
  ['Room 1.71','room171'], ['Room L2.72.04','lab'], ['Room L2.85','roomL285']
];
return room => {
  const match = room && roomKeys.find(([prefix]) => room.startsWith(prefix));
  el('map-panel').hidden = !match;
  if (match) showLocation(match[1]);
};
})();
