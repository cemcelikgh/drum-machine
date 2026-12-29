const kitBase = `${process.env.PUBLIC_URL}/assets/sounds/smooth-piano-kit`;

const smoothPianoKit = [
  {
    "key": "Q",
    "name": "Chord-1",
    "audio": `${kitBase}/Chord_1.mp3`
  },
  {
    "key": "W",
    "name": "Chord-2",
    "audio": `${kitBase}/Chord_2.mp3`
  },
  {
    "key": "E",
    "name": "Chord-3",
    "audio": `${kitBase}/Chord_3.mp3`
  },
  {
    "key": "A",
    "name": "Shaker",
    "audio": `${kitBase}/Give_us_a_light.mp3`
  },
  {
    "key": "S",
    "name": "Open_HH",
    "audio": `${kitBase}/Dry_Ohh.mp3`
  },
  {
    "key": "D",
    "name": "Closed_HH",
    "audio": `${kitBase}/Bld_H1.mp3`
  },
  {
    "key": "Z",
    "name": "Punchy-Kick",
    "audio": `${kitBase}/punchy_kick_1.mp3`
  },
  {
    "key": "X",
    "name": "Side-Stick",
    "audio": `${kitBase}/side_stick_1.mp3`
  },
  {
    "key": "C",
    "name": "Snare",
    "audio": `${kitBase}/Brk_Snr.mp3`
  }
];

export default smoothPianoKit;
