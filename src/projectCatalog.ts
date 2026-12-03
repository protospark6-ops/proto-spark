export type Project = {
  id: number
  title: string
  department: string
  difficulty: string
  duration: string
  image: string
  tags: string[]
  summary: string
}

type ProjectIdea = {
  title: string
  purpose: string
  topic: string
}

type DesignApproach = {
  label: string
  focus: string
}

const departments = [
  'Electronics',
  'Computer science',
  'Electrical',
  'Mechanical',
  'Civil',
  'Robotics',
  'Biomedical',
]

const approaches: Record<string, DesignApproach[]> = {
  Electronics: [
    { label: 'Low-power', focus: 'reducing energy use during continuous operation' },
    { label: 'IoT-enabled', focus: 'sharing readings through a connected dashboard' },
    { label: 'Wearable', focus: 'comfortable use while moving through daily routines' },
    { label: 'Wireless', focus: 'untethered operation and simple remote access' },
    { label: 'Real-time', focus: 'immediate feedback as conditions change' },
    { label: 'Automated', focus: 'responding to readings with minimal manual input' },
    { label: 'Edge-AI', focus: 'making useful decisions directly on the device' },
    { label: 'Portable', focus: 'easy setup and use in different locations' },
    { label: 'Accessible', focus: 'clear alerts and straightforward interaction' },
    { label: 'Energy-aware', focus: 'tracking and improving power use over time' },
  ],
  'Computer science': [
    { label: 'AI-assisted', focus: 'using machine learning to support useful decisions' },
    { label: 'Privacy-aware', focus: 'limiting personal data and protecting user control' },
    { label: 'Real-time', focus: 'showing changes and results as they happen' },
    { label: 'Accessible', focus: 'making the interface clear for a wide range of users' },
    { label: 'Cloud-connected', focus: 'keeping information available across devices' },
    { label: 'Offline-first', focus: 'remaining useful when network access is unavailable' },
    { label: 'Data-driven', focus: 'turning collected information into useful insights' },
    { label: 'Secure', focus: 'protecting accounts and information throughout the workflow' },
    { label: 'Automated', focus: 'handling repetitive tasks with fewer manual steps' },
    { label: 'Explainable', focus: 'showing people how a result or recommendation was reached' },
  ],
  Electrical: [
    { label: 'Renewable-powered', focus: 'making better use of clean energy sources' },
    { label: 'Energy-efficient', focus: 'reducing avoidable power consumption' },
    { label: 'IoT-enabled', focus: 'sharing readings for remote monitoring' },
    { label: 'Smart', focus: 'adapting operation to changing demand' },
    { label: 'Real-time', focus: 'displaying electrical conditions as they change' },
    { label: 'Predictive', focus: 'spotting patterns that can signal future faults' },
    { label: 'Grid-aware', focus: 'making demand and supply easier to understand' },
    { label: 'Portable', focus: 'supporting measurement and use in the field' },
    { label: 'Automated', focus: 'controlling routine electrical operations consistently' },
    { label: 'Fault-detecting', focus: 'identifying abnormal conditions early' },
  ],
  Mechanical: [
    { label: 'Lightweight', focus: 'reducing moving mass while retaining useful strength' },
    { label: 'Modular', focus: 'allowing parts to be adjusted or replaced independently' },
    { label: 'Ergonomic', focus: 'making the device more comfortable and intuitive to use' },
    { label: 'Automated', focus: 'reducing repetitive manual work' },
    { label: 'Compact', focus: 'fitting useful functions into a smaller workspace' },
    { label: 'Adjustable', focus: 'accommodating different users and working conditions' },
    { label: 'Sustainable', focus: 'favoring durable design and responsible material use' },
    { label: 'Precision', focus: 'improving repeatability and controlled movement' },
    { label: 'Safety-focused', focus: 'reducing user risk during normal operation' },
    { label: 'Maintenance-friendly', focus: 'making inspection and repair straightforward' },
  ],
  Civil: [
    { label: 'Climate-resilient', focus: 'responding to changing weather and local conditions' },
    { label: 'Sustainable', focus: 'using resources thoughtfully across the project lifecycle' },
    { label: 'Sensor-enabled', focus: 'using field observations to guide decisions' },
    { label: 'Smart', focus: 'using connected information to improve site operation' },
    { label: 'Modular', focus: 'making the design adaptable to different sites' },
    { label: 'Accessible', focus: 'supporting safe and convenient use by more people' },
    { label: 'Water-efficient', focus: 'reducing water loss and improving distribution' },
    { label: 'Seismic-aware', focus: 'making structural movement and safety easier to assess' },
    { label: 'Low-impact', focus: 'minimizing disruption to the surrounding environment' },
    { label: 'Data-driven', focus: 'using measurements to support planning and maintenance' },
  ],
  Robotics: [
    { label: 'Autonomous', focus: 'completing routine tasks with less direct control' },
    { label: 'Vision-guided', focus: 'using visual information to navigate and act' },
    { label: 'Voice-controlled', focus: 'accepting simple spoken commands' },
    { label: 'Modular', focus: 'allowing the robot to be reconfigured for new tasks' },
    { label: 'Collaborative', focus: 'working safely alongside people or other robots' },
    { label: 'Indoor', focus: 'navigating rooms and corridors reliably' },
    { label: 'Terrain-adaptive', focus: 'handling changes in surface and slope' },
    { label: 'Remote-operated', focus: 'supporting control from a separate location' },
    { label: 'Precision', focus: 'improving accuracy during positioning and handling' },
    { label: 'Safety-aware', focus: 'detecting obstacles and avoiding unsafe actions' },
  ],
  Biomedical: [
    { label: 'Wearable', focus: 'supporting comfortable monitoring during daily activity' },
    { label: 'Accessible', focus: 'making health information easier to understand and act on' },
    { label: 'Privacy-aware', focus: 'keeping sensitive health information under user control' },
    { label: 'IoT-enabled', focus: 'sharing readings with an appropriate care dashboard' },
    { label: 'AI-assisted', focus: 'highlighting patterns for further human review' },
    { label: 'Portable', focus: 'supporting use outside a fixed clinical setting' },
    { label: 'Non-invasive', focus: 'collecting useful observations without invasive procedures' },
    { label: 'Real-time', focus: 'providing timely readings and clear notifications' },
    { label: 'Preventive', focus: 'helping users notice patterns before they become concerns' },
    { label: 'Patient-centered', focus: 'making the experience more useful and understandable for patients' },
  ],
}

const ideas: Record<string, ProjectIdea[]> = {
  Electronics: [
    { title: 'Smart irrigation controller', purpose: 'Monitors soil conditions and schedules watering to help prevent dry plants and unnecessary water use.', topic: 'Agriculture' },
    { title: 'Wearable posture reminder', purpose: 'Recognizes prolonged slouching and gives a gentle prompt to support healthier sitting habits.', topic: 'Wearables' },
    { title: 'Home energy use monitor', purpose: 'Tracks household electricity use and makes periods of high demand easier to identify.', topic: 'Energy' },
    { title: 'Water leak alert system', purpose: 'Detects water where it should not be and sends an early warning before a small leak spreads.', topic: 'Home safety' },
    { title: 'Indoor air quality monitor', purpose: 'Tracks indoor air conditions and displays when ventilation may need attention.', topic: 'Environment' },
    { title: 'RFID attendance logger', purpose: 'Records check-ins with a tap and provides a simple, reviewable attendance log.', topic: 'Automation' },
    { title: 'Medicine schedule reminder', purpose: 'Prompts users about planned medicine times and records whether a reminder was acknowledged.', topic: 'Health' },
    { title: 'Wireless notice board', purpose: 'Displays announcements that can be updated remotely instead of rewritten by hand.', topic: 'Communication' },
    { title: 'Gesture control interface', purpose: 'Maps a small set of hand movements to commands for touch-free device control.', topic: 'Human-computer interaction' },
    { title: 'Battery health monitor', purpose: 'Tracks battery condition and highlights readings that may indicate reduced performance.', topic: 'Power systems' },
  ],
  'Computer science': [
    { title: 'Campus lost-and-found portal', purpose: 'Helps students report, search, and match misplaced belongings across campus.', topic: 'Web application' },
    { title: 'Study planner and progress tracker', purpose: 'Turns deadlines into a manageable study plan and shows progress by subject.', topic: 'Productivity' },
    { title: 'Local-language learning app', purpose: 'Helps learners practice vocabulary and everyday phrases through short guided exercises.', topic: 'Education' },
    { title: 'Accessible campus map', purpose: 'Shows routes and useful campus locations with options for different mobility needs.', topic: 'Accessibility' },
    { title: 'Waste sorting image classifier', purpose: 'Classifies common waste items and suggests the correct recycling category.', topic: 'Computer vision' },
    { title: 'Community issue reporting platform', purpose: 'Lets residents submit local issues, follow updates, and see resolved reports.', topic: 'Civic technology' },
    { title: 'Personal finance habit tracker', purpose: 'Groups everyday spending and helps users notice patterns against their own goals.', topic: 'Data visualization' },
    { title: 'Student peer-learning exchange', purpose: 'Connects students who can teach a subject with peers looking for help in it.', topic: 'Social platform' },
    { title: 'News source comparison tool', purpose: 'Organizes coverage of the same event so readers can compare sources and framing.', topic: 'Information literacy' },
    { title: 'Library seat availability app', purpose: 'Shows reported study-space availability and helps students find a suitable place to work.', topic: 'Campus services' },
  ],
  Electrical: [
    { title: 'Solar panel performance logger', purpose: 'Records solar generation over time and shows how sunlight and panel angle affect output.', topic: 'Renewable energy' },
    { title: 'Smart streetlight controller', purpose: 'Adjusts streetlight operation to surrounding brightness and activity patterns.', topic: 'Power systems' },
    { title: 'Microgrid load dashboard', purpose: 'Visualizes local generation and demand to make energy balancing easier to study.', topic: 'Microgrids' },
    { title: 'Single-phase power quality analyzer', purpose: 'Monitors supply conditions and flags variations that may affect connected equipment.', topic: 'Power quality' },
    { title: 'Electrical fault alert demonstrator', purpose: 'Identifies simulated abnormal circuit conditions and communicates the fault state clearly.', topic: 'Protection' },
    { title: 'Battery charging profile study', purpose: 'Compares charging behavior under different profiles and summarizes battery response.', topic: 'Energy storage' },
    { title: 'Smart transformer temperature monitor', purpose: 'Tracks transformer temperature trends and highlights conditions that need inspection.', topic: 'Condition monitoring' },
    { title: 'EV charging usage scheduler', purpose: 'Plans charging sessions around availability and energy demand to reduce peak loading.', topic: 'Electric mobility' },
    { title: 'Power factor learning demonstrator', purpose: 'Shows how reactive power correction changes a measured load condition.', topic: 'Power electronics' },
    { title: 'Wind turbine output visualizer', purpose: 'Compares wind conditions with generated output to explain turbine performance.', topic: 'Renewable energy' },
  ],
  Mechanical: [
    { title: 'Desktop pick-and-place arm', purpose: 'Moves lightweight objects between set positions to demonstrate mechanical design and motion control.', topic: 'Mechatronics' },
    { title: 'Compact seed planting mechanism', purpose: 'Places seeds at repeatable spacing and depth for small-scale planting trials.', topic: 'Agricultural design' },
    { title: 'Automatic bottle filling rig', purpose: 'Fills containers to a target level and demonstrates repeatable small-batch automation.', topic: 'Manufacturing' },
    { title: 'Adaptive wheelchair footrest', purpose: 'Explores adjustable support geometry to improve comfort for different users.', topic: 'Assistive design' },
    { title: 'Solar cooker tracking frame', purpose: 'Keeps a cooking reflector aligned with the sun to improve heat collection during a demonstration.', topic: 'Sustainable design' },
    { title: 'Miniature conveyor inspection station', purpose: 'Moves sample objects past an inspection point to study sorting and production flow.', topic: 'Production systems' },
    { title: 'Bicycle suspension test rig', purpose: 'Compares suspension response to repeatable bumps and loads in a controlled model.', topic: 'Vehicle engineering' },
    { title: 'Ergonomic hand tool redesign', purpose: 'Tests handle shapes and grip positions to reduce discomfort during repetitive tasks.', topic: 'Product design' },
    { title: 'Rainwater downpipe filter', purpose: 'Separates common debris from roof runoff before water reaches a storage container.', topic: 'Water systems' },
    { title: 'Mechanical material testing frame', purpose: 'Demonstrates controlled loading and records how sample materials deform.', topic: 'Materials engineering' },
  ],
  Civil: [
    { title: 'Rainwater harvesting planner', purpose: 'Estimates collection potential from a roof area and helps plan storage for a site.', topic: 'Water management' },
    { title: 'Earthquake-resistant building model', purpose: 'Compares structural layouts under repeatable vibration to explain seismic design choices.', topic: 'Structural engineering' },
    { title: 'Pavement condition mapping tool', purpose: 'Maps visible road defects so maintenance teams can prioritize inspections.', topic: 'Transportation' },
    { title: 'Flood-level community alert map', purpose: 'Combines reported water levels with locations to make local flood conditions easier to follow.', topic: 'Disaster resilience' },
    { title: 'Permeable pavement comparison', purpose: 'Measures how alternative surface samples absorb runoff and reduce standing water.', topic: 'Sustainable construction' },
    { title: 'Building daylight analysis model', purpose: 'Compares room layouts and openings to understand natural light across a building.', topic: 'Building design' },
    { title: 'Bridge vibration observation study', purpose: 'Records model bridge movement under repeatable loads to explore structural response.', topic: 'Structural monitoring' },
    { title: 'Construction site safety mapper', purpose: 'Marks hazards and safe routes on a site plan to improve daily work coordination.', topic: 'Site management' },
    { title: 'Greywater reuse layout', purpose: 'Plans a simple non-potable water route for uses such as garden irrigation.', topic: 'Water conservation' },
    { title: 'Concrete curing condition tracker', purpose: 'Logs curing conditions to compare how they relate to concrete sample performance.', topic: 'Materials engineering' },
  ],
  Robotics: [
    { title: 'Line-following delivery rover', purpose: 'Follows a marked route, avoids obstacles, and signals when it reaches its destination.', topic: 'Mobile robotics' },
    { title: 'Indoor mapping robot', purpose: 'Explores a room and builds a simple map to demonstrate robot localization.', topic: 'Autonomous navigation' },
    { title: 'Vision-guided object sorter', purpose: 'Recognizes object categories and directs each item to a selected destination.', topic: 'Computer vision' },
    { title: 'Robotic hand gesture interpreter', purpose: 'Recognizes a small set of hand signs and translates them into robot actions.', topic: 'Human-robot interaction' },
    { title: 'Plant-care mobile robot', purpose: 'Moves between plants and reports conditions that may need watering or attention.', topic: 'Agricultural robotics' },
    { title: 'Search-and-rescue terrain rover', purpose: 'Navigates a small obstacle course and reports points of interest from a remote view.', topic: 'Field robotics' },
    { title: 'Warehouse inventory rover', purpose: 'Follows aisles and scans marked storage locations to support inventory checks.', topic: 'Logistics' },
    { title: 'Voice-guided assistive robot', purpose: 'Responds to a limited set of spoken commands to carry out simple assistance tasks.', topic: 'Assistive robotics' },
    { title: 'Precision drawing robot', purpose: 'Converts a digital path into repeatable pen movement on a flat surface.', topic: 'Motion control' },
    { title: 'Cooperative multi-robot search', purpose: 'Coordinates multiple small robots to cover separate parts of a search area.', topic: 'Multi-agent systems' },
  ],
  Biomedical: [
    { title: 'Wearable heart-rate trend viewer', purpose: 'Displays pulse trends during activity to support personal wellness observation.', topic: 'Wearable health' },
    { title: 'Posture and movement coach', purpose: 'Recognizes selected movement patterns and provides feedback for exercise practice.', topic: 'Rehabilitation' },
    { title: 'Medication schedule assistant', purpose: 'Organizes medicine schedules and sends clear reminders at planned times.', topic: 'Patient support' },
    { title: 'Accessible sign-to-text aid', purpose: 'Recognizes a defined set of hand signs and presents them as readable text.', topic: 'Assistive technology' },
    { title: 'Fall-risk movement study', purpose: 'Analyzes balance-related movement patterns to support a supervised mobility study.', topic: 'Human movement' },
    { title: 'Digital stethoscope sound visualizer', purpose: 'Displays recorded heart or lung sounds as waveforms for educational comparison.', topic: 'Medical instrumentation' },
    { title: 'Rehabilitation repetition counter', purpose: 'Counts prescribed exercise movements and gives feedback on session progress.', topic: 'Rehabilitation' },
    { title: 'Clinic queue information display', purpose: 'Shows queue progress and service information to help patients navigate a clinic visit.', topic: 'Healthcare services' },
    { title: 'Hydration habit reminder', purpose: 'Helps users track water intake and build a consistent hydration routine.', topic: 'Wellness' },
    { title: 'Accessible patient call system', purpose: 'Provides a clear way for patients to request assistance and confirm that a call was received.', topic: 'Patient support' },
  ],
}

const departmentPhotos: Record<string, string[]> = {
  Electronics: [
    'photo-1518770660439-4636190af475',
    'photo-1581092160562-40aa08e78837',
    'photo-1581091226825-a6a2a5aee158',
    'photo-1581092795360-fd1ca04f0952',
    'photo-1510017803434-a899398421b3',
    'photo-1531297484001-80022131f5a1',
  ],
  'Computer science': [
    'photo-1555949963-ff9fe0c870eb',
    'photo-1519389950473-47ba0277781c',
    'photo-1516321318423-f06f85e504b3',
    'photo-1498050108023-c5249f4df085',
    'photo-1531297484001-80022131f5a1',
  ],
  Electrical: [
    'photo-1509391366360-2e959784a276',
    'photo-1473341304170-971dccb5ac1e',
    'photo-1497435334941-8c899ee9e8e9',
    'photo-1518770660439-4636190af475',
  ],
  Mechanical: [
    'photo-1581091226825-a6a2a5aee158',
    'photo-1581092160562-40aa08e78837',
    'photo-1581092795360-fd1ca04f0952',
    'photo-1504307651254-35680f356dfd',
  ],
  Civil: [
    'photo-1486406146926-c627a92ad1ab',
    'photo-1504307651254-35680f356dfd',
    'photo-1541888946425-d81bb19240f5',
    'photo-1497435334941-8c899ee9e8e9',
  ],
  Robotics: [
    'photo-1485827404703-89b55fcc595e',
    'photo-1581092160562-40aa08e78837',
    'photo-1581091226825-a6a2a5aee158',
    'photo-1518770660439-4636190af475',
    'photo-1581092795360-fd1ca04f0952',
  ],
  Biomedical: [
    'photo-1532094349884-543bc11b234d',
    'photo-1576091160399-112ba8d25d1d',
    'photo-1510017803434-a899398421b3',
    'photo-1559757148-5c350d0d3c56',
    'photo-1576091160550-2173dba999ef',
  ],
}

const createProjectPhoto = (id: number, department: string) => {
  const departmentPool = departmentPhotos[department]
  const photoId = departmentPool[(id * 17 + Math.floor(id / 10)) % departmentPool.length]
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&h=560&q=82&crop=entropy`
}

export const projects: Project[] = departments.flatMap((department, departmentIndex) =>
  ideas[department].flatMap((idea, ideaIndex) =>
    approaches[department].map((approach, approachIndex) => ({
      id: departmentIndex * 100 + ideaIndex * 10 + approachIndex + 1,
      title: `${approach.label} ${idea.title}`,
      department,
      difficulty: approachIndex < 3 ? 'Beginner friendly' : approachIndex < 8 ? 'Intermediate' : 'Advanced',
      duration: approachIndex < 3 ? '2–3 weeks' : approachIndex < 8 ? '3–4 weeks' : '4–6 weeks',
      image: createProjectPhoto(departmentIndex * 100 + ideaIndex * 10 + approachIndex + 1, department),
      tags: [approach.label, idea.topic],
      summary: `${idea.purpose} This version focuses on ${approach.focus}.`,
    })),
  ),
)