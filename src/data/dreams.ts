export type DreamCategoryKey = 'puzzle' | 'writing' | 'music' | 'ice_skating' | 'party_player' | 'party_artisan' | 'dance';

export interface DreamGoal {
  /** Unieke sleutel voor voortgangs-opslag (AsyncStorage). */
  key: string;
  text: string;
  /** null = geen punten — bv. de Ice Skating-uitdagingen die een nieuwe skating move ontgrendelen i.p.v. punten. */
  points: number | null;
}

export interface DreamSection {
  /** Subsectie-naam zoals in-game (bv. "Parkour Party", "Hide & Seek") — null als de categorie geen subsecties heeft. */
  label: string | null;
  goals: DreamGoal[];
}

export interface DreamCategory {
  key: DreamCategoryKey;
  /** Engelse naam zoals in-game — net als "Ordering Machine" of "Dog & Cat Moments" niet per taal vertaald. */
  name: string;
  emoji: string;
  maxScore: number;
  sections: DreamSection[];
}

function section(categoryKey: DreamCategoryKey, label: string | null, entries: [string, number | null][]): DreamSection {
  return {
    label,
    goals: entries.map(([text, points], i) => ({ key: `${categoryKey}:${label ?? 'main'}:${i}`, text, points })),
  };
}

/** Bron: dream logs aangeleverd door de gebruiker (in-game screenshots + handmatig overgetypt). */
export const DREAM_CATEGORIES: DreamCategory[] = [
  {
    key: 'puzzle',
    name: 'Puzzle',
    emoji: '🧩',
    maxScore: 2000,
    sections: [
      section('puzzle', null, [
        ['Purchase a Puzzle Box', 20],
        ['Help 1 D.G. Member', 30],
        ['Complete 1 Puzzle', 20],
        ['Complete the Edge of a Puzzle', 30],
        ['Obtain 1 Completed Puzzle', 30],
        ['Place 1 Completed Puzzle', 30],
        ['Obtain 1 Completed Puzzle (Small)', 30],
        ['Obtain 2 Completed Puzzles (Small)', 30],
        ['Obtain 4 Completed Puzzles (Small)', 50],
        ['Obtain 6 Completed Puzzles (Small)', 50],
        ['Obtain 1 Completed Puzzle (Medium)', 30],
        ['Obtain 2 Completed Puzzles (Medium)', 30],
        ['Obtain 4 Completed Puzzles (Medium)', 50],
        ['Obtain 6 Completed Puzzles (Medium)', 50],
        ['Obtain 1 Completed Puzzle (Large)', 30],
        ['Obtain 2 Completed Puzzles (Large)', 30],
        ['Obtain 4 Completed Puzzles (Large)', 50],
        ['Obtain 6 Completed Puzzles (Large)', 80],
        ['Obtain 1 Completed Puzzle (Extra Large)', 30],
        ['Obtain 2 Completed Puzzles (Extra Large)', 30],
        ['Obtain 4 Completed Puzzles (Extra Large)', 50],
        ['Obtain 6 Completed Puzzles (Extra Large)', 80],
      ]),
    ],
  },
  {
    key: 'writing',
    name: 'Writing',
    emoji: '📖',
    maxScore: 6500,
    sections: [
      section('writing', null, [
        ['Purchase a Writing Desk', 30],
        ['Read Any Book', 30],
        ['Create One Book', 30],
        ['Insert an Image into a Book', 30],
        ['Add Any Book to Your Collection', 30],
        ['Publish One Book', 30],
        ['Retrieve Published Books', 30],
        ['1 D.G. Member Reads Your Book', 30],
        ['10 D.G. Members Read Your Book', 50],
        ['30 D.G. Members Read Your Book', 80],
        ['60 D.G. Members Read Your Book', 110],
        ['90 D.G. Members Read Your Book', 150],
        ['1 D.G. Member Likes Your Book', 30],
        ['10 D.G. Members Like Your Book', 50],
        ['30 D.G. Members Like Your Book', 80],
        ['60 D.G. Members Like Your Book', 110],
        ['90 D.G. Members Like Your Book', 150],
        ['Publish One Book Publicly', 30],
        ['1 D.G. Member Purchases Your Book', 30],
        ['10 D.G. Members Purchase Your Book', 50],
        ['30 D.G. Members Purchase Your Book', 80],
        ['60 D.G. Members Purchase Your Book', 110],
        ['90 D.G. Members Purchase Your Book', 150],
      ]),
    ],
  },
  {
    key: 'music',
    name: 'Music',
    emoji: '🎵',
    maxScore: 6500,
    sections: [
      section('music', null, [
        ['Own 1 Instrument', 30],
        ['Play 1 Music CD', 30],
        ['Play the Piano Once', 10],
        ['Play the Drum Set Once', 10],
        ['Play the Recorder Once', 10],
        ['Own 1 Phonograph', 30],
        ['Play an Instrument Once', 30],
        ["Join Another Player's Recording", 50],
        ['Record 1 Piece of Music', 30],
        ['Burn 1 Music CD', 30],
        ['Duplicate 1 Music CD', 30],
        ['1 D.G. Member Plays Your CD', 30],
        ['10 D.G. Members Play Your CD', 50],
        ['30 D.G. Members Play Your CD', 80],
        ['60 D.G. Members Play Your CD', 110],
        ['90 D.G. Members Play Your CD', 150],
        ['1 D.G. Member Likes Your CD', 30],
        ['10 D.G. Members Like Your CD', 50],
        ['30 D.G. Members Like Your CD', 80],
        ['60 D.G. Members Like Your CD', 110],
        ['90 D.G. Members Like Your CD', 150],
        ['Release 1 Music CD Publicly', 30],
        ['1 D.G. Member Purchases Your CD', 30],
        ['10 D.G. Members Purchase Your CD', 50],
        ['30 D.G. Members Purchase Your CD', 80],
        ['60 D.G. Members Purchase Your CD', 110],
        ['90 D.G. Members Purchase Your CD', 150],
      ]),
    ],
  },
  {
    key: 'ice_skating',
    name: 'Ice Skating',
    emoji: '⛸️',
    maxScore: 2800,
    sections: [
      section('ice_skating', null, [
        ['Try Ice Skating', 10],
        ['Place an Ice Rink in Your Home', 20],
        ['Edit an Ice Skating Set', 10],
        ['Perform an Impressive Combo of Continuous Moves', 20],
        ['Achieve a Perfect Rating in Normal Mode', 20],
        ['Achieve 10 Consecutive Perfect Ratings', 50],
        ['Perform 5 Different Actions in a Single Challenge', 30],
        ['Perform 10 Different Actions in a Single Challenge', 30],
        ['Score 7600 Points in a Single Challenge Mode Run', 20],
        ['Score 7800 Points in a Single Challenge Mode Run', 20],
        ['Score 8000 Points in a Single Challenge Mode Run', 20],
        ['Score 8200 Points in a Single Challenge Mode Run', 30],
        ['Score 8400 Points in a Single Challenge Mode Run', 30],
        ['Score 8600 Points in a Single Challenge Mode Run', 30],
        ['Score 8800 Points in a Single Challenge Mode Run', 50],
        ['Score 9000 Points in a Single Challenge Mode Run', 50],
        ['Score 9100 Points in a Single Challenge Mode Run', 50],
        ['Score 9200 Points in a Single Challenge Mode Run', 50],
      ]),
      section(
        'ice_skating',
        'Challenge Goals',
        [
          ['Perform an Action', null],
          ...Array.from({ length: 28 }, (_, i): [string, null] => [`Complete ${i + 1} Challenge Goal${i === 0 ? '' : 's'}`, null]),
        ],
      ),
    ],
  },
  {
    key: 'party_player',
    name: 'Party Player',
    emoji: '🎉',
    maxScore: 6000,
    sections: [
      section('party_player', 'Parkour Party', [
        ['Accept a Parkour Party Invitation', 30],
        ['Clear Any Parkour Party', 30],
        ['Participate in a Parkour Party with Friends', 30],
        ['Participate in a Parkour Party with Friends 3 Times', 50],
        ['Participate in a Parkour Party with at Least 3 Other D.G. Members', 30],
        ['Check Your Score on the Scoreboard During a Parkour Party', 30],
        ['Upload Your Score to the Scoreboard During a Parkour Party', 30],
        ['Upload Your Score to the Scoreboard a Total of 2 Times During a Parkour Party', 50],
        ['Upload Your Score to the Scoreboard a Total of 3 Times During a Parkour Party', 80],
        ['Improve Your Ranking During a Single Parkour Party', 30],
        ['Improve Your Ranking a Total of 3 Times in a Parkour Party', 50],
        ['Win 1st Place in a Parkour Party', 100],
        ['Set a New Record Time for Clearing a Parkour Party', 30],
        ['Set a Total of 3 New Record Times for Clearing Parkour Parties', 50],
        ['Clear Parkour Parties Designed by 2 Different Creators', 50],
        ['Clear Parkour Parties Designed by 3 Different Creators', 50],
        ['Clear Parkour Parties Designed by 5 Different Creators', 80],
        ['Clear Parkour Parties Designed by 10 Different Creators', 100],
      ]),
      section('party_player', 'Hide & Seek', [
        ['Join and Complete Hide & Seek', 30],
        ['Earn a Total of 3 Post-Match Titles in Hide & Seek', 30],
        ['Earn a Total of 5 Post-Match Titles in Hide & Seek', 50],
        ['Earn a Total of 10 Post-Match Titles in Hide & Seek', 100],
        ['Receive a Like from 1 D.G. Member in Hide & Seek', 30],
        ['Receive 10 Likes from D.G. Members in Hide & Seek', 50],
        ['Receive 30 Likes from D.G. Members in Hide & Seek', 100],
        ['Complete a Total of 5 Hide & Seek Parties', 30],
        ['Complete a Total of 10 Hide & Seek Parties', 50],
        ['Complete a Total of 30 Hide & Seek Parties', 100],
        ['Complete a Hide & Seek Party as an Investigative Journalist', 30],
        ['Win a Hide & Seek Party as an Investigative Journalist', 50],
        ['Win 5 Hide & Seek Parties as an Investigative Journalist', 80],
        ['Win 10 Hide & Seek Parties as an Investigative Journalist', 100],
        ['Discover a Mysterious Grimkin in Hide & Seek', 50],
        ['Discover 10 Mysterious Grimkins in Hide & Seek', 80],
        ['Discover 30 Mysterious Grimkins in Hide & Seek', 100],
        ['Discover 50 Mysterious Grimkins in Hide & Seek', 30],
        ['Complete Hide & Seek as a Mysterious Grimkin Host', 30],
        ['Pop a Bubble as a Mysterious Grimkin Host', 30],
        ['Pop 10 Bubbles as a Mysterious Grimkin Host', 50],
        ['Pop 30 Bubbles as a Mysterious Grimkin Host', 80],
        ['Pop 50 Bubbles as a Mysterious Grimkin Host', 100],
        ['Win Hide & Seek as a Mysterious Grimkin Host', 50],
        ['Win 5 Times Hide & Seek as a Mysterious Grimkin Host', 80],
        ['Win 10 Times Hide & Seek as a Mysterious Grimkin Host', 100],
        ['During the Mischief Phase of Hide & Seek, Split into 3 Furniture Replicas', 50],
      ]),
    ],
  },
  {
    key: 'party_artisan',
    name: 'Party Artisan',
    emoji: '🛠️',
    maxScore: 6000,
    sections: [
      section('party_artisan', 'Parkour Party', [
        ["Purchase a Starting Rug and a Finish Rug from Bob's Home Decor Store", 30],
        ['Complete Research on Any Entertainment Furniture in the Self-Service Lab', 30],
        ['Complete Research on Any Entertainment Furniture 2 Times in the Self-Service Lab', 50],
        ['Complete Research on Any Entertainment Furniture 4 Times in the Self-Service Lab', 80],
        ['Purchase Any Entertainment Furniture from the Research Lab', 30],
        ['Create a Gameplay Blueprint by Creating New or Importing', 30],
        ['Place a Starting Rug and Finish Rug in a Blueprint', 30],
        ['While Creating a Gameplay Blueprint, Place Any Party Gameplay Furniture', 30],
        ['While Creating a Gameplay Blueprint, Place 6 Party Gameplay Furniture', 50],
        ['Edit the Chessboard Trap Once', 30],
        ['Use Trial Mode While Creating a Gameplay Blueprint', 30],
        ['Complete a Blueprint & Save It', 30],
        ['Verify a Parkour Party Gameplay Blueprint', 30],
        ['Successfully Start a Parkour Party', 30],
        ['Pass Verification for 2 Parkour Party Gameplay Blueprints', 50],
        ['Pass Verification for 4 Parkour Party Gameplay Blueprints', 80],
        ['Pass Verification for 6 Parkour Party Gameplay Blueprints', 100],
        ['Participate in Parkour Parties with 3 Different D.G. Members', 30],
        ['Place Pillar Platforms at Different Heights in a Gameplay Blueprint', 30],
        ['Place 2 Different Types of Parkour Party Furniture in a Blueprint', 30],
      ]),
      section('party_artisan', 'Hide & Seek', [
        ['Unlock Hide & Seek', 50],
        ['Successfully Start Hide & Seek', 50],
        ['Invite 1 D.G. Member to Join Your Hide & Seek', 100],
        ['Complete a Hide & Seek Party You Started', 80],
        ["Use 'Play Again' to Quickly Start Hide & Seek", 50],
        ['Complete a Total of 5 Hide & Seek Parties You Started', 80],
        ['Complete a Total of 10 Hide & Seek Parties You Started', 100],
        ['Complete a Total of 30 Hide & Seek Parties You Started', 150],
        ['Have a D.G. Member Like Your Hide & Seek Party', 80],
        ['Have 10 D.G. Members Like Your Hide & Seek Party', 100],
        ['Have 30 D.G. Members Like Your Hide & Seek Party', 150],
      ]),
    ],
  },
  {
    key: 'dance',
    name: 'Dance',
    emoji: '💃',
    maxScore: 6500,
    sections: [
      section('dance', null, [
        ['Purchase a Dance Mirror at Ka Ching General Store', 30],
        ['Use 1 Dance Notation', 30],
        ['Create a Dance', 30],
        ['Favorite a Dance', 30],
        ['Create 1 Dance Notation', 30],
        ['1 Other D.G. Member Has Liked Your Dance Notation', 30],
        ['10 Other D.G. Members Have Liked Your Dance Notation', 50],
        ['30 Other D.G. Members Have Liked Your Dance Notation', 80],
        ['60 Other D.G. Members Have Liked Your Dance Notation', 110],
        ['90 Other D.G. Members Have Liked Your Dance Notation', 150],
        ['Your Dance Notation Is Being Used by 1 Other D.G. Member', 30],
        ['Your Dance Notation Is Being Used by 10 Other D.G. Members', 50],
        ['Your Dance Notation Is Being Used by 30 Other D.G. Members', 80],
        ['Your Dance Notation Is Being Used by 60 Other D.G. Members', 110],
        ['Your Dance Notation Is Being Used by 90 Other D.G. Members', 150],
        ['Release 1 Dance Notation Publicly', 30],
        ['1 Other D.G. Member Has Purchased Your Dance Notation', 30],
        ['10 Other D.G. Members Have Purchased Your Dance Notation', 50],
        ['30 Other D.G. Members Have Purchased Your Dance Notation', 80],
        ['60 Other D.G. Members Have Purchased Your Dance Notation', 110],
        ['90 Other D.G. Members Have Purchased Your Dance Notation', 150],
        ['Add Music While Creating a Dance', 30],
        ['Add Emotes While Creating a Dance', 30],
      ]),
    ],
  },
];

export function useDreamCategories(): DreamCategory[] {
  return DREAM_CATEGORIES;
}
