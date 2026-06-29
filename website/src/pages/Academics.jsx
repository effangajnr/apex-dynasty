import { useState, useEffect } from 'react'
import api from '../services/api'
import {
  MdSchool, MdEmojiEvents, MdScience, MdMenuBook,
  MdSportsBasketball, MdComputer, MdBrush, MdMusicNote,
  MdCheckCircle, MdArrowForward, MdPeople,
} from 'react-icons/md'
import { Link } from 'react-router-dom'

const tabs = ['Overview', 'Nursery & Primary', 'High School']

const nurserySubjects = [
  { code: 'ENG', name: 'English Language',            category: 'core'     },
  { code: 'MTH', name: 'Mathematics',                 category: 'core'     },
  { code: 'BST', name: 'Basic Science',               category: 'core'     },
  { code: 'SOS', name: 'Social Studies',              category: 'core'     },
  { code: 'CRS', name: 'Christian Religion',          category: 'core'     },
  { code: 'IRS', name: 'Islamic Religion',            category: 'elective' },
  { code: 'AGR', name: 'Agricultural Science',        category: 'elective' },
  { code: 'HEC', name: 'Home Economics',              category: 'elective' },
  { code: 'CCA', name: 'Cultural & Creative Arts',    category: 'elective' },
  { code: 'PHE', name: 'Physical & Health Education', category: 'core'     },
]

const highSubjects = [
  { code: 'ENG', name: 'English Language',            category: 'core'     },
  { code: 'MTH', name: 'Mathematics',                 category: 'core'     },
  { code: 'PHY', name: 'Physics',                     category: 'core'     },
  { code: 'CHM', name: 'Chemistry',                   category: 'core'     },
  { code: 'BIO', name: 'Biology',                     category: 'core'     },
  { code: 'GEO', name: 'Geography',                   category: 'core'     },
  { code: 'HIS', name: 'History',                     category: 'core'     },
  { code: 'CRS', name: 'Christian Religion',          category: 'core'     },
  { code: 'ECO', name: 'Economics',                   category: 'elective' },
  { code: 'GOV', name: 'Government',                  category: 'elective' },
  { code: 'LIT', name: 'Literature in English',       category: 'elective' },
  { code: 'FUR', name: 'Further Mathematics',         category: 'elective' },
  { code: 'ICT', name: 'Information Technology',      category: 'core'     },
  { code: 'PHE', name: 'Physical & Health Education', category: 'core'     },
]

const nurseryClasses = [
  { name: 'Nursery 1', arm: 'A', level: 'Nursery', capacity: 30 },
  { name: 'Nursery 2', arm: 'A', level: 'Nursery', capacity: 30 },
  { name: 'Primary 1', arm: 'A', level: 'Primary', capacity: 35 },
  { name: 'Primary 1', arm: 'B', level: 'Primary', capacity: 35 },
  { name: 'Primary 2', arm: 'A', level: 'Primary', capacity: 35 },
  { name: 'Primary 2', arm: 'B', level: 'Primary', capacity: 35 },
  { name: 'Primary 3', arm: 'A', level: 'Primary', capacity: 35 },
  { name: 'Primary 4', arm: 'A', level: 'Primary', capacity: 35 },
  { name: 'Primary 5', arm: 'A', level: 'Primary', capacity: 35 },
  { name: 'Primary 6', arm: 'A', level: 'Primary', capacity: 35 },
]

const highClasses = [
  { name: 'JSS 1', arm: 'A', level: 'Junior',  capacity: 40 },
  { name: 'JSS 1', arm: 'B', level: 'Junior',  capacity: 40 },
  { name: 'JSS 2', arm: 'A', level: 'Junior',  capacity: 40 },
  { name: 'JSS 3', arm: 'A', level: 'Junior',  capacity: 40 },
  { name: 'SSS 1', arm: 'A', level: 'Senior',  capacity: 40 },
  { name: 'SSS 1', arm: 'B', level: 'Senior',  capacity: 40 },
  { name: 'SSS 2', arm: 'A', level: 'Senior',  capacity: 40 },
  { name: 'SSS 3', arm: 'A', level: 'Senior',  capacity: 40 },
]

const activities = [
  { icon: MdSportsBasketball, title: 'Sports',         desc: 'Football, basketball, athletics, inter-house sports and more.'          },
  { icon: MdComputer,         title: 'ICT Club',        desc: 'Coding, digital literacy and technology innovation programmes.'          },
  { icon: MdBrush,            title: 'Arts & Crafts',  desc: 'Drawing, painting, sculpting and creative expression.'                  },
  { icon: MdMusicNote,        title: 'Music & Drama',  desc: 'Choir, drama club, cultural performances and school concerts.'          },
  { icon: MdMenuBook,         title: 'Debate Club',    desc: 'Public speaking, critical thinking and argumentation skills.'            },
  { icon: MdPeople,           title: 'Student Council',desc: 'Leadership, governance and community service initiatives.'              },
]

export default function Academics() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div>

      {/* ── Hero ── */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=80)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90" />
        <div className="relative z-10 max-w-[1200px] mx-auto px-8 lg:px-12 py-32 w-full">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-accent font-semibold text-xs uppercase tracking-widest mb-5">
              Apex Dynasty Schools
            </p>
            <h1 className="text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Academics
            </h1>
            <p className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
              A rigorous, balanced curriculum designed to develop critical thinkers, creative problem-solvers, and compassionate leaders across both schools.
            </p>
          </div>
        </div>
      </section>

      {/* ── Tabs ── */}
      <div className="bg-white border-b border-gray-200 sticky top-[104px] z-30">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="flex items-center gap-0">
            {tabs.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-all ${
                  activeTab === i
                    ? 'text-primary border-accent'
                    : 'text-gray-500 border-transparent hover:text-primary hover:border-accent/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Overview Tab ── */}
      {activeTab === 0 && (
        <div>

          {/* Approach */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Approach</p>
                  <h2 className="text-4xl text-primary mb-6">Education That Goes Beyond the Textbook</h2>
                  <p className="text-gray-500 leading-relaxed mb-5">
                    At Apex Dynasty Schools, we believe that true education goes beyond memorisation and examinations. We develop the whole child — intellectually, socially, emotionally, and physically — preparing them for the demands of the modern world.
                  </p>
                  <p className="text-gray-500 leading-relaxed mb-5">
                    Our curriculum is aligned with the Nigerian national curriculum and enriched with 21st-century skills including critical thinking, collaboration, communication, and creativity. We combine structured classroom learning with hands-on experiences, co-curricular activities, and character education.
                  </p>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    Our teachers are not just subject specialists — they are mentors, facilitators, and role models who inspire students to reach their full potential.
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      'Nigerian national curriculum + 21st century enrichment',
                      'Regular continuous assessment and examinations',
                      'Strong focus on literacy and numeracy from early years',
                      'Character education integrated into daily school life',
                      'Active parent involvement and regular reporting',
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                        <MdCheckCircle size={18} className="text-accent flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { icon: MdSchool,      color: 'bg-blue-50 text-blue-600',    title: 'Nursery & Primary', desc: 'Ages 3–12. Strong foundation in literacy, numeracy and life skills.' },
                    { icon: MdEmojiEvents, color: 'bg-amber-50 text-amber-600',  title: 'High School',        desc: 'Ages 12–18. Academic excellence and preparation for WAEC/NECO.'   },
                    { icon: MdMenuBook,    color: 'bg-green-50 text-green-600',  title: 'Rich Curriculum',   desc: 'Core and elective subjects tailored to each level and age group.'  },
                    { icon: MdScience,     color: 'bg-purple-50 text-purple-600',title: 'Practical Learning', desc: 'Labs, projects, and hands-on activities to reinforce learning.'     },
                  ].map((c, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-all hover:-translate-y-1">
                      <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mb-4`}>
                        <c.icon size={24} />
                      </div>
                      <h4 className="text-primary font-semibold font-sans text-sm mb-2">{c.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Academic Calendar */}
          <section className="py-24">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="text-center mb-16">
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Academic Calendar</p>
                <h2 className="text-4xl text-primary mb-4">2025/2026 Academic Session</h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
                  Three terms of focused learning, growth, and achievement.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    term:    'First Term',
                    months:  'September — December 2025',
                    status:  'In Session',
                    statusColor: 'bg-green-100 text-green-700',
                    events:  ['Resumption: 8th September 2025', 'Mid-Term Break: 17th October 2025', 'End of Term Exams: November 2025', 'Christmas Break: December 2025'],
                  },
                  {
                    term:    'Second Term',
                    months:  'January — April 2026',
                    status:  'Upcoming',
                    statusColor: 'bg-blue-100 text-blue-700',
                    events:  ['Resumption: 5th January 2026', 'Mid-Term Break: February 2026', 'End of Term Exams: March 2026', 'Easter Break: April 2026'],
                  },
                  {
                    term:    'Third Term',
                    months:  'April — July 2026',
                    status:  'Upcoming',
                    statusColor: 'bg-gray-100 text-gray-600',
                    events:  ['Resumption: 20th April 2026', 'Mid-Term Break: May 2026', 'Promotion Exams: June 2026', 'Long Vacation: July 2026'],
                  },
                ].map((t, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all">
                    <div className="bg-primary p-6">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-white text-lg">{t.term}</h3>
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.statusColor}`}>
                          {t.status}
                        </span>
                      </div>
                      <p className="text-white/70 text-sm">{t.months}</p>
                    </div>
                    <div className="p-6">
                      <div className="flex flex-col gap-3">
                        {t.events.map((e, j) => (
                          <div key={j} className="flex items-start gap-3 text-sm text-gray-600">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                            {e}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Co-curricular */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="text-center mb-16">
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Beyond the Classroom</p>
                <h2 className="text-4xl text-primary mb-4">Co-Curricular Activities</h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
                  We develop talent, confidence, and character through a rich variety of activities.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activities.map((a, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm p-8 flex gap-5 items-start hover:shadow-md transition-all hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                      <a.icon size={22} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-primary font-semibold font-sans mb-2">{a.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{a.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      )}

      {/* ── Nursery & Primary Tab ── */}
      {activeTab === 1 && (
        <div>

          {/* About */}
          <section className="py-24">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">ADNPS</p>
                  <h2 className="text-4xl text-primary mb-6">Nursery & Primary School</h2>
                  <p className="text-gray-500 leading-relaxed mb-5">
                    Our Nursery & Primary School serves children from age 3 through 12, covering Nursery 1 & 2 and Primary 1 through 6. We provide a warm, structured, and stimulating learning environment that nurtures every child's natural curiosity and builds a strong academic foundation.
                  </p>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    Our approach combines play-based learning in the early years with progressively structured academic programmes in primary school. By the time students complete Primary 6, they are well-prepared for secondary education with strong skills in literacy, numeracy, science, and critical thinking.
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      'Qualified and experienced early years teachers',
                      'Small class sizes — maximum 30–35 students',
                      'Regular homework and continuous assessment',
                      'Common Entrance and scholarship preparation',
                      'Strong parent-teacher partnership',
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                        <MdCheckCircle size={18} className="text-accent flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  className="relative h-[450px] rounded-2xl overflow-hidden shadow-xl"
                  style={{ backgroundImage: `url(https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-accent rounded-xl p-3">
                        <MdSchool size={28} className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold">ADNPS</div>
                        <div className="text-white/70 text-sm">Ages 3 — 12</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Classes */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="text-center mb-16">
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Classes</p>
                <h2 className="text-4xl text-primary mb-4">Class Structure</h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
                  From Nursery through Primary 6 — a structured progression designed for each stage of development.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Nursery', 'Primary'].map(level => (
                  <div key={level} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className="bg-accent px-6 py-4">
                      <h3 className="text-white font-semibold font-sans">{level} Classes</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {nurseryClasses.filter(c => c.level === level).map((c, i) => (
                        <div key={i} className="flex items-center justify-between px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                              <MdSchool size={16} className="text-accent" />
                            </div>
                            <span className="text-gray-800 font-medium text-sm">{c.name} {c.arm}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <span className="bg-gray-100 px-2.5 py-1 rounded-full capitalize">{c.level}</span>
                            <span>Max {c.capacity} students</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Subjects */}
          <section className="py-24">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="text-center mb-16">
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Curriculum</p>
                <h2 className="text-4xl text-primary mb-4">Subjects Offered</h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
                  A balanced mix of core and elective subjects to develop well-rounded young learners.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {['core', 'elective'].map(cat => (
                  <div key={cat} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className={`px-6 py-4 ${cat === 'core' ? 'bg-primary' : 'bg-gray-700'}`}>
                      <h3 className="text-white font-semibold font-sans capitalize">{cat} Subjects</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {nurserySubjects.filter(s => s.category === cat).map((s, i) => (
                        <div key={i} className="flex items-center justify-between px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-accent bg-accent/10 px-2 py-1 rounded font-sans">{s.code}</span>
                            <span className="text-gray-800 text-sm">{s.name}</span>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full capitalize font-medium ${
                            cat === 'core' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
                          }`}>{cat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      )}

      {/* ── High School Tab ── */}
      {activeTab === 2 && (
        <div>

          {/* About */}
          <section className="py-24">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div
                  className="relative h-[450px] rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1"
                  style={{ backgroundImage: `url(https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="flex items-center gap-4">
                      <div className="bg-accent rounded-xl p-3">
                        <MdEmojiEvents size={28} className="text-white" />
                      </div>
                      <div>
                        <div className="text-white font-semibold">ADIHS</div>
                        <div className="text-white/70 text-sm">Ages 12 — 18</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2">
                  <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">ADIHS</p>
                  <h2 className="text-4xl text-primary mb-6">International High School</h2>
                  <p className="text-gray-500 leading-relaxed mb-5">
                    Our International High School serves students from JSS 1 through SSS 3 (ages 12–18). We offer a rigorous academic programme that prepares students for WAEC, NECO, and university entrance examinations while developing the life skills needed for lifelong success.
                  </p>
                  <p className="text-gray-500 leading-relaxed mb-8">
                    Students in SSS choose from Science, Arts, or Commercial tracks — allowing them to focus on their strengths and career aspirations. Our dedicated subject specialists and well-equipped laboratories ensure every student gets the best preparation possible.
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      'Dedicated subject specialist teachers',
                      'Science, Arts and Commercial tracks in SSS',
                      'Well-equipped Physics, Chemistry & Biology labs',
                      'WAEC and NECO examination preparation',
                      'University and career counselling',
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-gray-700 text-sm">
                        <MdCheckCircle size={18} className="text-primary flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Classes */}
          <section className="py-24 bg-gray-50">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="text-center mb-16">
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Classes</p>
                <h2 className="text-4xl text-primary mb-4">Class Structure</h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
                  Junior and Senior Secondary classes designed for academic excellence and holistic development.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Junior', 'Senior'].map(level => (
                  <div key={level} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className={`px-6 py-4 ${level === 'Junior' ? 'bg-primary' : 'bg-primary-light'}`}>
                      <h3 className="text-white font-semibold font-sans">{level} Secondary Classes</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {highClasses.filter(c => c.level === level).map((c, i) => (
                        <div key={i} className="flex items-center justify-between px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                              <MdSchool size={16} className="text-primary" />
                            </div>
                            <span className="text-gray-800 font-medium text-sm">{c.name} {c.arm}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                            <span className="bg-gray-100 px-2.5 py-1 rounded-full">{c.level}</span>
                            <span>Max {c.capacity} students</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Subjects */}
          <section className="py-24">
            <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
              <div className="text-center mb-16">
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Curriculum</p>
                <h2 className="text-4xl text-primary mb-4">Subjects Offered</h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
                  A comprehensive curriculum covering core and elective subjects across all secondary classes.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {['core', 'elective'].map(cat => (
                  <div key={cat} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className={`px-6 py-4 ${cat === 'core' ? 'bg-primary' : 'bg-gray-700'}`}>
                      <h3 className="text-white font-semibold font-sans capitalize">{cat} Subjects</h3>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {highSubjects.filter(s => s.category === cat).map((s, i) => (
                        <div key={i} className="flex items-center justify-between px-6 py-4">
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded font-sans">{s.code}</span>
                            <span className="text-gray-800 text-sm">{s.name}</span>
                          </div>
                          <span className={`text-xs px-2.5 py-1 rounded-full capitalize font-medium ${
                            cat === 'core' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-500'
                          }`}>{cat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      )}

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-accent to-amber-500 py-24 px-8 lg:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <MdSchool size={60} className="text-white/80 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl text-white mb-5">Ready to Enrol Your Child?</h2>
          <p className="text-white/90 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            Applications are open for the 2025/2026 academic session across both schools.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions"
              className="bg-white text-accent px-10 py-4 rounded-xl font-bold text-base inline-flex items-center gap-2 hover:bg-gray-50 hover:-translate-y-0.5 transition-all shadow-lg">
              Apply Now <MdArrowForward size={20} />
            </Link>
            <Link to="/contact"
              className="bg-transparent text-white px-10 py-4 rounded-xl font-semibold text-base border-2 border-white/60 inline-flex items-center gap-2 hover:bg-white/15 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}