import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'
import {
  MdSchool, MdPeople, MdEmojiEvents, MdStar,
  MdArrowForward, MdPhone, MdCheckCircle,
  MdPlayArrow, MdLocationOn, MdEmail,
} from 'react-icons/md'

const heroSlides = [
  {
    image:    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80',
    badge:    'Welcome to Apex Dynasty Schools',
    title:    'Shaping the Leaders of Tomorrow',
    subtitle: 'World-class education from nursery through secondary level. We nurture excellence, character, and innovation in every child.',
  },
  {
    image:    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80',
    badge:    'Nursery & Primary School',
    title:    "Where Every Child's Journey Begins",
    subtitle: 'A warm, stimulating environment for children aged 3–12. Building strong foundations through play, discovery, and structured learning.',
  },
  {
    image:    'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1600&q=80',
    badge:    'International High School',
    title:    'Excellence in Secondary Education',
    subtitle: 'Preparing students for WAEC, NECO, and beyond. Our graduates go on to excel in universities across Nigeria and the world.',
  },
  {
    image:    'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=1600&q=80',
    badge:    'Est. 2010 — Lagos, Nigeria',
    title:    'Trusted by Hundreds of Families',
    subtitle: 'Over 15 years of delivering quality education, building character, and transforming lives one student at a time.',
  },
]

const schools = [
  {
    name:   'Nursery & Primary School',
    abbr:   'ADNPS',
    ages:   'Ages 3 — 12',
    image:  'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80',
    desc:   'Providing quality early childhood and primary education. We lay the foundation for lifelong learning through play, discovery, and structured academics.',
    levels: ['Nursery 1 & 2', 'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6'],
    icon:   MdSchool,
  },
  {
    name:   'International High School',
    abbr:   'ADIHS',
    ages:   'Ages 12 — 18',
    image:  'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80',
    desc:   'Offering junior and senior secondary education with a strong focus on excellence, character development, and preparation for tertiary education.',
    levels: ['JSS 1', 'JSS 2', 'JSS 3', 'SSS 1', 'SSS 2', 'SSS 3'],
    icon:   MdEmojiEvents,
  },
]

export default function Home() {
  const [announcements, setAnnouncements] = useState([])
  const [stats, setStats]                 = useState({ students: 0, staff: 0, classes: 0 })
  const [current, setCurrent]             = useState(0)

  const next = useCallback(() => setCurrent(c => (c + 1) % heroSlides.length), [])
  const prev = useCallback(() => setCurrent(c => (c - 1 + heroSlides.length) % heroSlides.length), [])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  useEffect(() => { loadData() }, [])

  const loadData = async () => {
    try {
      const [ann1, ann2, s1, s2, st1, st2, cl1, cl2] = await Promise.all([
        api.get('/announcements', { params: { school_id: 1 } }),
        api.get('/announcements', { params: { school_id: 2 } }),
        api.get('/students',      { params: { school_id: 1 } }),
        api.get('/students',      { params: { school_id: 2 } }),
        api.get('/staff',         { params: { school_id: 1 } }),
        api.get('/staff',         { params: { school_id: 2 } }),
        api.get('/classes',       { params: { school_id: 1 } }),
        api.get('/classes',       { params: { school_id: 2 } }),
      ])
      const allAnn = [...(ann1.data.data || []), ...(ann2.data.data || [])]
        .filter(a => a.is_public)
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 3)
      setAnnouncements(allAnn)
      setStats({
        students: (s1.data.data?.length  || 0) + (s2.data.data?.length  || 0),
        staff:    (st1.data.data?.length || 0) + (st2.data.data?.length || 0),
        classes:  (cl1.data.data?.length || 0) + (cl2.data.data?.length || 0),
      })
    } catch { }
  }

  const slide = heroSlides[current]

  return (
    <div>

      {/* ── Hero Slider ── */}
      <section className="relative h-screen min-h-[650px] overflow-hidden">
        {heroSlides.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${s.image})`,
                transform: i === current ? 'scale(1)' : 'scale(1.05)',
                transition: 'transform 8000ms ease',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-[1200px] mx-auto px-8 lg:px-12 w-full pt-24">
            <div className="max-w-2xl">
              <p className="text-accent font-semibold text-xs uppercase tracking-widest mb-5">
                {slide.badge}
              </p>
              <h1 className="text-5xl lg:text-6xl xl:text-7xl text-white mb-6 leading-tight">
                {slide.title}
              </h1>
              <p className="text-lg lg:text-xl text-white/85 mb-10 leading-relaxed max-w-xl">
                {slide.subtitle}
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link to="/admissions"
                  className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-xl font-semibold text-base hover:bg-accent-light hover:-translate-y-0.5 transition-all shadow-lg">
                  Apply Now <MdArrowForward size={20} />
                </Link>
                <Link to="/about"
                  className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-semibold text-base border border-white/30 hover:bg-white/25 transition-all">
                  <MdPlayArrow size={20} /> Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 group flex items-center transition-all"
        >
          <div
            className="w-10 h-10 border-l-2 border-b-2 border-white/70 group-hover:border-accent transition-all duration-300"
            style={{ transform: 'rotate(45deg)' }}
          />
        </button>
        <button
          onClick={next}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 group flex items-center transition-all"
        >
          <div
            className="w-10 h-10 border-r-2 border-t-2 border-white/70 group-hover:border-accent transition-all duration-300"
            style={{ transform: 'rotate(45deg)' }}
          />
        </button>

        {/* Dots */}
        <div className="absolute bottom-28 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === current ? 'bg-accent w-8' : 'bg-white/50 w-2'
              }`}
            />
          ))}
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 z-20 bg-black/30 backdrop-blur-md border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {[
                { value: `${stats.students}+`, label: 'Students Enrolled',  icon: MdSchool      },
                { value: `${stats.staff}+`,    label: 'Expert Educators',   icon: MdPeople      },
                { value: `${stats.classes}+`,  label: 'Active Classes',     icon: MdEmojiEvents },
                { value: '15+',                label: 'Years of Excellence', icon: MdStar        },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-4 px-8 py-5">
                  <s.icon size={30} className="text-accent flex-shrink-0" />
                  <div>
                    <div className="text-2xl font-extrabold text-white font-sans leading-none">{s.value}</div>
                    <div className="text-xs text-white/60 mt-1">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>



      {/* ── Why Choose Us ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Why Apex Dynasty</p>
            <h2 className="text-4xl text-primary mb-4">A School That Cares</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              We go beyond academics to develop well-rounded individuals ready to excel in any field.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: MdSchool,      color: 'bg-blue-50 text-blue-600',    title: 'Academic Excellence',     desc: 'Our students consistently achieve outstanding results in WAEC, NECO and Common Entrance examinations.' },
              { icon: MdEmojiEvents, color: 'bg-amber-50 text-amber-600',  title: 'Sports & Co-curriculars', desc: 'From inter-house sports to debate clubs, we develop talent beyond the classroom.' },
              { icon: MdPeople,      color: 'bg-green-50 text-green-600',  title: 'Holistic Development',    desc: 'We build character, confidence, and values alongside academic knowledge.' },
              { icon: MdStar,        color: 'bg-purple-50 text-purple-600',title: 'Expert Teachers',          desc: "All our teachers are qualified, experienced, and passionate about children's development." },
              { icon: MdSchool,      color: 'bg-rose-50 text-rose-600',    title: 'Modern Facilities',       desc: 'Well-equipped classrooms, science labs, library, and ICT facilities for 21st century learning.' },
              { icon: MdCheckCircle, color: 'bg-teal-50 text-teal-600',    title: 'Safe Environment',        desc: 'A secure, nurturing environment where every child feels safe, valued, and supported.' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-all hover:-translate-y-1">
                <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mb-6`}>
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl text-primary mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Two Schools ── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Schools</p>
            <h2 className="text-4xl text-primary mb-4">Two Great Schools, One Vision</h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
              Each school is uniquely designed for its students while sharing the same Apex Dynasty values.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {schools.map((school, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-all group">

                {/* Header with BG Image */}
                <div
                  className="relative h-52 overflow-hidden"
                  style={{ backgroundImage: `url(${school.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                >
                  <div className="absolute inset-0 bg-primary/75" />
                  <div className="absolute inset-0 p-8 flex items-end">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center flex-shrink-0">
                        <school.icon size={28} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-white text-xl mb-1">{school.name}</h3>
                        <div className="flex items-center gap-3">
                          <span className="text-accent text-sm font-semibold">{school.abbr}</span>
                          <span className="w-1 h-1 rounded-full bg-white/40" />
                          <span className="text-white/70 text-sm">{school.ages}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-10">
                  <p className="text-gray-500 leading-relaxed mb-6 text-sm">{school.desc}</p>
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {school.levels.map((l, j) => (
                      <div key={j} className="flex items-center gap-2 text-gray-700 text-sm">
                        <MdCheckCircle className="text-accent flex-shrink-0" size={16} />
                        {l}
                      </div>
                    ))}
                  </div>
                  <Link to="/about"
                    className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:text-accent transition-colors group-hover:gap-3">
                    Learn more <MdArrowForward size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="bg-primary py-20 px-8 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center">
            {[
              { value: `${stats.students}+`, label: 'Happy Students'       },
              { value: `${stats.staff}+`,    label: 'Expert Teachers'      },
              { value: `${stats.classes}+`,  label: 'Active Classes'       },
              { value: '100%',               label: 'Dedication'           },
              { value: '15+',                label: 'Years of Excellence'   },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-4xl font-extrabold text-accent font-sans mb-2">{s.value}</div>
                <div className="text-white/70 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Announcements ── */}
      {announcements.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
            <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
              <div>
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Latest News</p>
                <h2 className="text-4xl text-primary">Announcements</h2>
              </div>
              <Link to="/announcements"
                className="text-primary font-semibold flex items-center gap-2 hover:text-accent transition-colors text-sm">
                View all <MdArrowForward />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {announcements.map(a => (
                <div key={a.id} className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="flex items-center gap-2 mb-5">
                    <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-full text-xs font-semibold uppercase">
                      {a.audience}
                    </span>
                    <span className="text-gray-400 text-xs">
                      {new Date(a.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="text-lg text-primary mb-3 leading-snug">{a.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonials ── */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8 lg:px-12">
          <div className="text-center mb-16">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="text-4xl text-primary">What Parents Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: 'Apex Dynasty has transformed my child completely. The teachers are dedicated and the environment is nurturing. Best decision we ever made.', name: 'Mrs Adunola Adeyemi', role: 'Parent, Primary 2',    initial: 'A' },
              { quote: 'My son passed his WAEC with flying colours thanks to the amazing preparation at Apex Dynasty High School. Highly recommended!',              name: 'Mr Babatunde Fashola',  role: 'Parent, SS3 Graduate', initial: 'B' },
              { quote: 'The school strikes the perfect balance between academics and extracurriculars. My daughter loves going to school every day.',                name: 'Mrs Fatima Aliyu',       role: 'Parent, JSS 1',        initial: 'F' },
            ].map((t, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-all">
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <MdStar key={j} className="text-accent" size={18} />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-8 italic text-sm">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold text-base flex-shrink-0">
                    {t.initial}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-gray-400 text-xs mt-0.5">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-r from-accent to-amber-500 py-24 px-8 lg:px-12 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent_60%)]" />
        <div className="max-w-[1200px] mx-auto relative z-10">
          <MdSchool size={60} className="text-white/80 mx-auto mb-6" />
          <h2 className="text-4xl lg:text-5xl text-white mb-5">Ready to Join Our Family?</h2>
          <p className="text-white/90 text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            Applications are open for the 2025/2026 academic session. Secure your child's place today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/admissions"
              className="bg-white text-accent px-10 py-4 rounded-xl font-bold text-base inline-flex items-center gap-2 hover:bg-gray-50 hover:-translate-y-0.5 transition-all shadow-lg">
              Apply Now <MdArrowForward size={20} />
            </Link>
            <Link to="/contact"
              className="bg-transparent text-white px-10 py-4 rounded-xl font-semibold text-base border-2 border-white/60 inline-flex items-center gap-2 hover:bg-white/15 transition-all">
              Contact Us <MdPhone size={20} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}