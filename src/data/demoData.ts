import type { Campaign, Challenge, Creator, Opportunity, Professional } from '../types'

export const professionals: Professional[] = [
  {
    id: 'rich-benz', name: 'Rich Benz', handle: '@richcuts', initials: 'RB', discipline: 'Video editor',
    skills: ['Short-form editing', 'Story pacing', 'Captions'], level: 'Intermediate', availability: 'Available',
    workTypes: ['One-time', 'Recurring', 'Long-term'], software: ['DaVinci Resolve', 'After Effects'], student: false,
    location: 'Remote', accent: '#5f8cff',
    bio: 'Short-form editor focused on clean story arcs, readable captions, and retaining the creator’s own voice.',
    portfolio: [
      { id: 'rb-1', title: 'Monarch short-form slot 01', format: 'Vertical video', description: 'Replace with an approved short-form edit and project notes.', placeholder: true, color: '#5f8cff' },
      { id: 'rb-2', title: 'Monarch short-form slot 02', format: 'Vertical video', description: 'Replace with an approved short-form edit and project notes.', placeholder: true, color: '#ff8066' },
      { id: 'rb-3', title: 'Monarch short-form slot 03', format: 'Vertical video', description: 'Replace with an approved short-form edit and project notes.', placeholder: true, color: '#63d7b0' },
    ],
  },
  {
    id: 'mina-park', name: 'Mina Park', handle: '@minamakesmotion', initials: 'MP', discipline: 'Animator',
    skills: ['2D animation', 'Motion graphics', 'Stream packages'], level: 'Experienced', availability: 'Limited',
    workTypes: ['One-time', 'Recurring'], software: ['After Effects', 'Blender'], student: false,
    location: 'Remote', accent: '#b98cff', bio: 'Animator building expressive packages for channels that want a visual system, not just a logo.',
    portfolio: [{ id: 'mp-1', title: 'Dialogue motion study', format: '2D animation', description: 'A timing and expression study for an original scene.', color: '#b98cff' }],
  },
  {
    id: 'devon-rivera', name: 'Devon Rivera', handle: '@devondraws', initials: 'DR', discipline: 'Thumbnail artist',
    skills: ['Thumbnail design', 'Illustration', 'Brand systems'], level: 'Emerging', availability: 'Available',
    workTypes: ['One-time', 'Recurring'], software: ['Photoshop', 'Procreate'], student: true,
    location: 'Hybrid', accent: '#ffb454', bio: 'SFSU design student exploring story-first thumbnails and expressive illustration for gaming channels.',
    portfolio: [{ id: 'dr-1', title: 'Three-frame tension study', format: 'Thumbnail set', description: 'A self-directed study in composition and readable emotion.', color: '#ffb454' }],
  },
  {
    id: 'imani-cole', name: 'Imani Cole', handle: '@imanisound', initials: 'IC', discipline: 'Composer',
    skills: ['Original music', 'Sound design', 'Mixing'], level: 'Experienced', availability: 'Available',
    workTypes: ['One-time', 'Long-term'], software: ['Ableton Live', 'Pro Tools'], student: false,
    location: 'Remote', accent: '#63d7b0', bio: 'Composer and sound designer creating flexible themes for video essays, live shows, and narrative series.',
    portfolio: [{ id: 'ic-1', title: 'Night transit suite', format: 'Original score', description: 'Three connected cues for a fictional travel series.', color: '#63d7b0' }],
  },
  {
    id: 'leo-santos', name: 'Leo Santos', handle: '@leosocial', initials: 'LS', discipline: 'Social media manager',
    skills: ['Content strategy', 'Community management', 'Analytics'], level: 'Intermediate', availability: 'Limited',
    workTypes: ['Recurring', 'Long-term'], software: ['Notion', 'YouTube Studio'], student: false,
    location: 'Remote', accent: '#ff8066', bio: 'Community-minded strategist helping creators turn scattered posts into sustainable publishing systems.',
    portfolio: [{ id: 'ls-1', title: 'Launch calendar framework', format: 'Strategy system', description: 'A reusable planning system for a fictional weekly show.', color: '#ff8066' }],
  },
  {
    id: 'nora-chen', name: 'Nora Chen', handle: '@norawrites', initials: 'NC', discipline: 'Writer',
    skills: ['Scriptwriting', 'Research', 'Story editing'], level: 'Emerging', availability: 'Available',
    workTypes: ['One-time', 'Internship'], software: ['Google Docs', 'Notion'], student: true,
    location: 'Local', accent: '#75a7ff', bio: 'Student writer developing concise scripts and research packages for educational and culture-focused video.',
    portfolio: [{ id: 'nc-1', title: 'Five-minute explainer', format: 'Sample script', description: 'A sourced, self-directed script about public art.', color: '#75a7ff' }],
  },
]

export const creators: Creator[] = [
  {
    id: 'monarch', name: 'Monarch', handle: '@monarch', initials: 'MO', categories: ['Gaming', 'Live entertainment'],
    platforms: ['Twitch', 'YouTube', 'TikTok'],
    bio: 'Illustrative creator profile for the NAM Network classroom demonstration. Replace this biography, content examples, and links with approved information before public use.',
    team: ['Community moderator'], openOpportunityIds: ['opp-monarch-editor'],
    preferences: ['Long-term creative relationships', 'Remote collaboration', 'Clear feedback cycles'], accent: '#a982ff', illustrative: true,
  },
  {
    id: 'atlas-kim', name: 'Atlas Kim', handle: '@atlasexplains', initials: 'AK', categories: ['Education', 'Technology'],
    platforms: ['YouTube', 'Newsletter'], bio: 'Fictional video essay creator making approachable explainers about technology and everyday systems.',
    team: ['Researcher', 'Thumbnail artist'], openOpportunityIds: ['opp-motion'], preferences: ['Project-based work', 'Async communication'], accent: '#5f8cff',
  },
  {
    id: 'cassia-live', name: 'Cassia Live', handle: '@cassialive', initials: 'CL', categories: ['Music', 'Behind the scenes'],
    platforms: ['YouTube', 'Instagram'], bio: 'Fictional independent musician documenting live sessions, arrangement, and the work behind each release.',
    team: ['Audio engineer'], openOpportunityIds: ['opp-cover-art'], preferences: ['Local shoots', 'Artist-led collaboration'], accent: '#ff8066',
  },
  {
    id: 'northstar-table', name: 'Northstar Table', handle: '@northstartable', initials: 'NT', categories: ['TTRPG', 'Narrative'],
    platforms: ['Twitch', 'Podcast'], bio: 'Fictional actual-play group producing character-driven campaigns and community events.',
    team: ['Producer', 'Community moderator'], openOpportunityIds: ['opp-composer'], preferences: ['Seasonal contracts', 'Collaborative worldbuilding'], accent: '#63d7b0',
  },
]

export const opportunities: Opportunity[] = [
  {
    id: 'opp-monarch-editor', creatorId: 'monarch', creatorName: 'Monarch', title: 'Short-form video editor',
    summary: 'Shape livestream moments into focused vertical stories with readable captions and clean pacing.',
    description: 'The illustrative brief calls for a recurring editor who can identify a strong moment, build a clear opening beat, and deliver vertical cuts without losing the creator’s natural voice.',
    type: 'Recurring', paid: true, compensation: 'Illustrative range: $250–$400 per 3-video package',
    skills: ['Short-form editing', 'Captions', 'Story pacing'], location: 'Remote', studentFriendly: true, posted: '2 days ago',
    expectations: ['Three vertical edits per package', 'One revision round', 'Project files remain organized'], application: 'Share one relevant sample or a NAM challenge submission.',
  },
  {
    id: 'opp-motion', creatorId: 'atlas-kim', creatorName: 'Atlas Kim', title: 'Motion designer for explainer series',
    summary: 'Create a reusable motion language for diagrams, chapter transitions, and title sequences.',
    description: 'Build a small, reusable motion toolkit for a fictional six-part technology explainer series.',
    type: 'One-time', paid: true, compensation: 'Fixed project: $1,800–$2,400 illustrative range',
    skills: ['Motion graphics', 'After Effects', 'Design systems'], location: 'Remote', studentFriendly: false, posted: 'Today',
    expectations: ['Style frames before animation', 'Reusable project templates', 'Two review milestones'], application: 'Send a reel and a short note about systems thinking.',
  },
  {
    id: 'opp-cover-art', creatorId: 'cassia-live', creatorName: 'Cassia Live', title: 'Live-session cover artist',
    summary: 'Develop a small set of illustrated covers for an independent live-session series.',
    description: 'A fictional collaboration with a modest paid production budget and room for an emerging illustrator to develop a credited series.',
    type: 'One-time', paid: true, compensation: 'Illustrative budget: $600 for four covers',
    skills: ['Illustration', 'Typography', 'Social crops'], location: 'Hybrid', studentFriendly: true, posted: 'Yesterday',
    expectations: ['Four covers', 'Editable source files', 'Credit on release posts'], application: 'Portfolio or challenge submission accepted.',
  },
  {
    id: 'opp-composer', creatorId: 'northstar-table', creatorName: 'Northstar Table', title: 'Theme composer for new campaign',
    summary: 'Compose a flexible opening theme and short scene motifs for a fictional actual-play season.',
    description: 'The team wants a composer who enjoys collaborative worldbuilding and can create variations from a core musical idea.',
    type: 'Long-term', paid: true, compensation: 'Negotiated per cue; paid test brief',
    skills: ['Composition', 'Mixing', 'Narrative music'], location: 'Remote', studentFriendly: true, posted: '4 days ago',
    expectations: ['Opening theme', 'Three short motifs', 'Commercial license negotiated separately'], application: 'Send a relevant cue or complete the scoring challenge.',
  },
  {
    id: 'opp-campus', creatorId: 'sfsu-demo', creatorName: 'Campus Creators SF', title: 'Student production circle',
    summary: 'Meet other students to trade feedback, build portfolio pieces, and form small production teams.',
    description: 'A hypothetical campus community listing for demonstration. This is not an official university program or partnership.',
    type: 'Collaboration', paid: false, compensation: 'Unpaid peer collaboration; scope and credit agreed before work begins',
    skills: ['Any creative discipline'], location: 'Local', studentFriendly: true, posted: 'This week',
    expectations: ['Respect participant ownership', 'Credit every contribution', 'No commercial use without permission'], application: 'Introduce yourself and the craft you want to practice.',
  },
  {
    id: 'opp-intern', creatorId: 'atlas-kim', creatorName: 'Atlas Kim', title: 'Editorial research internship',
    summary: 'Support source gathering and visual research for a fictional educational channel.',
    description: 'A paid, semester-length illustrative internship designed around mentorship and portfolio-ready research packets.',
    type: 'Internship', paid: true, compensation: 'Illustrative: $22/hour, 8 hours/week',
    skills: ['Research', 'Writing', 'Source checking'], location: 'Remote', studentFriendly: true, posted: '3 days ago',
    expectations: ['Weekly research packet', 'Source annotations', 'Mentored editorial review'], application: 'Submit one writing or research sample.',
  },
]

export const challenges: Challenge[] = [
  { id: 'challenge-highlight', title: 'Find the story in a gaming highlight', type: 'Standardized', discipline: 'Video editing', host: 'NAM Network demo', brief: 'Use the same fictional 90-second gameplay source to make a 20–30 second vertical story with a clear opening beat.', materials: ['Gameplay proxy clip', 'Transcript', 'Brand-safe music stems'], submissions: 12, deadline: '18 days left', color: '#5f8cff' },
  { id: 'challenge-thumbnail', title: 'One moment, three thumbnail directions', type: 'Standardized', discipline: 'Thumbnail design', host: 'NAM Network demo', brief: 'Create three materially different thumbnail concepts from the same fictional video brief.', materials: ['Brief', 'Character cutouts', 'Style constraints'], submissions: 8, deadline: '24 days left', color: '#ffb454' },
  { id: 'challenge-monarch', title: 'Monarch short-form approach', type: 'Creator-specific', discipline: 'Video editing', host: 'Monarch · illustrative', brief: 'Show how you would structure an authorized placeholder livestream moment for vertical viewing. No submitted work may be published or commercially used without the contributor’s permission and compensation agreement.', materials: ['Placeholder proxy', 'Transcript excerpt', 'Delivery notes'], submissions: 4, deadline: '10 days left', color: '#a982ff' },
  { id: 'challenge-score', title: 'Score a quiet reveal', type: 'Standardized', discipline: 'Music composition', host: 'NAM Network demo', brief: 'Compose a 35-second cue for a fictional dialogue scene, leaving space for speech and a final reveal.', materials: ['Silent scene animatic', 'Cue sheet', 'Dialogue timing'], submissions: 6, deadline: '20 days left', color: '#63d7b0' },
]

export const campaigns: Campaign[] = [
  { id: 'campaign-lumina', sponsor: 'Lumina Labs', title: 'Desk-light creator stories', category: 'Creator tools', brief: 'Fictional campaign inviting creators to show how lighting changes a real production workflow.', eligibility: ['US-based creator', 'Original behind-the-scenes content', 'Brand-safe channel'], compensation: 'Illustrative: $1,500 flat fee + product', deadline: 'Applications close in 12 days', color: '#5f8cff' },
  { id: 'campaign-kite', sponsor: 'Kite & Key Audio', title: 'Sound that travels', category: 'Audio', brief: 'Fictional campaign for musicians, podcasters, and video creators producing away from a permanent studio.', eligibility: ['Audio-led content', 'Average 2 uploads/month', 'Usage rights reviewed before acceptance'], compensation: 'Illustrative: $900–$2,200 by deliverable', deadline: 'Applications close in 19 days', color: '#63d7b0' },
  { id: 'campaign-pixel', sponsor: 'Pixel Pantry', title: 'Indie game discovery month', category: 'Gaming', brief: 'Fictional campaign supporting thoughtful first-look videos for a curated group of independent games.', eligibility: ['Gaming or culture channel', 'Disclosure required', 'Editorial opinion remains independent'], compensation: 'Illustrative: $750 flat fee per accepted video', deadline: 'Applications close in 8 days', color: '#ff8066' },
]

export const roleLabels = {
  creator: { name: 'Monarch', detail: 'Creator account', initials: 'MO' },
  professional: { name: 'Jordan Lee', detail: 'Creative professional', initials: 'JL' },
  student: { name: 'Avery Chen', detail: 'University student', initials: 'AC' },
  sponsor: { name: 'Lumina Labs', detail: 'Sponsor account', initials: 'LL' },
} as const
