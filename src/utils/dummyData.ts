import { Team, Match, PointsTable, IPLData } from '@/definitions/ipl';

// IPL 2024 Teams
export const teams: Record<string, Team> = {
  'CSK': {
    id: 'CSK',
    name: 'Chennai Super Kings',
    shortName: 'CSK',
    logo: '/team-logos/csk.png',
    color: '#FFFF00'
  },
  'MI': {
    id: 'MI',
    name: 'Mumbai Indians',
    shortName: 'MI',
    logo: '/team-logos/mi.png',
    color: '#004BA0'
  },
  'RCB': {
    id: 'RCB',
    name: 'Royal Challengers Bangalore',
    shortName: 'RCB',
    logo: '/team-logos/rcb.png',
    color: '#EC1C24'
  },
  'KKR': {
    id: 'KKR',
    name: 'Kolkata Knight Riders',
    shortName: 'KKR',
    logo: '/team-logos/kkr.png',
    color: '#3A225D'
  },
  'DC': {
    id: 'DC',
    name: 'Delhi Capitals',
    shortName: 'DC',
    logo: '/team-logos/dc.png',
    color: '#17479E'
  },
  'PBKS': {
    id: 'PBKS',
    name: 'Punjab Kings',
    shortName: 'PBKS',
    logo: '/team-logos/pbks.png',
    color: '#DD1F2D'
  },
  'RR': {
    id: 'RR',
    name: 'Rajasthan Royals',
    shortName: 'RR',
    logo: '/team-logos/rr.png',
    color: '#254AA5'
  },
  'SRH': {
    id: 'SRH',
    name: 'Sunrisers Hyderabad',
    shortName: 'SRH',
    logo: '/team-logos/srh.png',
    color: '#FF822A'
  },
  'GT': {
    id: 'GT',
    name: 'Gujarat Titans',
    shortName: 'GT',
    logo: '/team-logos/gt.png',
    color: '#1B2951'
  },
  'LSG': {
    id: 'LSG',
    name: 'Lucknow Super Giants',
    shortName: 'LSG',
    logo: '/team-logos/lsg.png',
    color: '#00A1E0'
  }
};

// Generate dummy matches
export const generateDummyMatches = (): Match[] => {
  const teamIds = Object.keys(teams);
  const venues = [
    'Wankhede Stadium, Mumbai',
    'M. A. Chidambaram Stadium, Chennai',
    'Eden Gardens, Kolkata',
    'Chinnaswamy Stadium, Bangalore',
    'Feroz Shah Kotla, Delhi',
    'Sawai Mansingh Stadium, Jaipur',
    'IS Bindra Stadium, Mohali',
    'Rajiv Gandhi Intl Stadium, Hyderabad',
    'Narendra Modi Stadium, Ahmedabad',
    'Bharat Ratna Shri Atal Bihari Vajpayee Ekana Cricket Stadium, Lucknow'
  ];

  const matches: Match[] = [];
  const today = new Date();
  
  // Generate 20 matches (past, present, future)
  for (let i = 0; i < 20; i++) {
    const matchDate = new Date(today);
    matchDate.setDate(today.getDate() + i - 10); // 10 past, 10 future
    
    const homeTeamId = teamIds[Math.floor(Math.random() * teamIds.length)];
    let awayTeamId = teamIds[Math.floor(Math.random() * teamIds.length)];
    while (awayTeamId === homeTeamId) {
      awayTeamId = teamIds[Math.floor(Math.random() * teamIds.length)];
    }
    
    const venue = venues[Math.floor(Math.random() * venues.length)];
    const hour = 15 + Math.floor(Math.random() * 5); // 3 PM to 7 PM
    
    let status: 'upcoming' | 'live' | 'completed';
    if (i < 9) status = 'completed';
    else if (i === 9) status = 'live';
    else status = 'upcoming';
    
    const match: Match = {
      id: `match-${i + 1}`,
      homeTeam: teams[homeTeamId],
      awayTeam: teams[awayTeamId],
      date: matchDate.toISOString().split('T')[0],
      time: `${hour}:30`,
      venue,
      status,
    };
    
    if (status === 'completed') {
      const winner = Math.random() > 0.5 ? homeTeamId : awayTeamId;
      const margin = Math.floor(Math.random() * 50) + 1;
      match.result = `${teams[winner].shortName} won by ${Math.random() > 0.5 ? `${margin} runs` : `${Math.floor(margin/10)} wickets`}`;
    }
    
    if (status === 'live') {
      match.liveScore = {
        homeTeamScore: `${120 + Math.floor(Math.random() * 80)}/${Math.floor(Math.random() * 8)}`,
        awayTeamScore: `${100 + Math.floor(Math.random() * 60)}/${Math.floor(Math.random() * 6)}`,
        overs: `${Math.floor(Math.random() * 20)}.${Math.floor(Math.random() * 6)}`,
        currentInnings: Math.random() > 0.5 ? '1st Innings' : '2nd Innings'
      };
    }
    
    matches.push(match);
  }
  
  return matches.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
};

// Generate dummy points table
export const generateDummyPointsTable = (): PointsTable => {
  const teamIds = Object.keys(teams);
  const entries = teamIds.map((teamId, index) => {
    const played = 10 + Math.floor(Math.random() * 4);
    const won = Math.floor(Math.random() * (played + 1));
    const lost = played - won;
    const points = won * 2;
    
    return {
      position: index + 1,
      team: teams[teamId],
      played,
      won,
      lost,
      tied: 0,
      noResult: 0,
      points,
      netRunRate: parseFloat((Math.random() * 2 - 1).toFixed(3)),
      recent: Array.from({ length: 5 }, () => Math.random() > 0.4 ? 'W' : 'L')
    };
  });
  
  // Sort by points, then by net run rate
  entries.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    return b.netRunRate - a.netRunRate;
  });
  
  // Update positions
  entries.forEach((entry, index) => {
    entry.position = index + 1;
  });
  
  return {
    entries,
    lastUpdated: new Date().toISOString()
  };
};

export const generateDummyIPLData = (): IPLData => {
  const matches = generateDummyMatches();
  const pointsTable = generateDummyPointsTable();
  const liveMatch = matches.find(match => match.status === 'live');
  const upcomingMatches = matches.filter(match => match.status === 'upcoming').slice(0, 5);
  
  return {
    matches,
    pointsTable,
    liveMatch,
    upcomingMatches,
    lastUpdated: new Date().toISOString()
  };
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatTime = (timeString: string): string => {
  const [hours, minutes] = timeString.split(':');
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes));
  return date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};
