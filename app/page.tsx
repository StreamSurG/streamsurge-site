"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">

      {/* ================= GLOBAL BACKGROUND ================= */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">

        <motion.div
          animate={{
            y: [0, 40, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
          }}
          className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full"
        />

        <motion.div
          animate={{
            y: [0, -40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-blue-500/20 blur-[140px] rounded-full"
        />

      </div>

      {/* ================= NAVBAR ================= */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-6 lg:px-10">

          <div className="h-[90px] flex items-center justify-between">

            {/* LOGO */}
            <div>

              <h1 className="text-3xl lg:text-5xl font-black tracking-[-0.08em] leading-none">

                <span className="text-white">
                  STREAM
                </span>

                <span className="text-purple-500">
                  SURGE
                </span>

              </h1>

              <p className="text-[10px] tracking-[0.45em] text-purple-300 mt-2">

                BY OPTIFY'S TEAM

              </p>

            </div>

            {/* NAVIGATION */}
            <nav className="hidden lg:flex items-center gap-10">

              {[
                {
                  name: "About",
                  link: "#about",
                },

                {
                  name: "Creators",
                  link: "#creators",
                },

                {
                  name: "Services",
                  link: "#services",
                },

                {
                  name: "Platforms",
                  link: "#platforms",
                },

                {
                  name: "Reviews",
                  link: "#reviews",
                },

                {
                  name: "Awards",
                  link: "#awards",
                },

              ].map((item) => (

                <a
                  key={item.name}
                  href={item.link}
                  className="text-gray-400 hover:text-white transition-all duration-300 text-sm hover:scale-105"
                >

                  {item.name}

                </a>

              ))}

            </nav>

            {/* CTA */}
            <a
              href="https://discord.gg/ckZpeh5tH"
              target="_blank"
              className="bg-gradient-to-r from-purple-600 to-fuchsia-500 px-7 py-4 rounded-2xl font-bold text-sm shadow-[0_0_40px_rgba(168,85,247,0.35)] hover:scale-105 transition-all duration-300"
            >

              Join Discord

            </a>

          </div>

        </div>

      </header>

      {/* ================= HERO ================= */}
      <motion.section
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="relative pt-[150px] lg:pt-[180px] pb-24 lg:pb-32 px-6 lg:px-16"
>

  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

    {/* LEFT */}
    <div>

      <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-green-500/20 bg-green-500/10 mb-10">

        <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

        <span className="text-green-400 text-[11px] tracking-[0.35em] font-black">

          VERIFIED CREATOR SYSTEMS

        </span>

      </div>

      <h1 className="text-[3rem] sm:text-[4rem] lg:text-[7rem] font-black leading-[0.9] tracking-[-0.08em] mb-8">

        Scale Your
        <br />

        <span className="text-purple-500">
          Stream Faster
        </span>

      </h1>

      <p className="text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mb-12">

        Creator operations infrastructure engineered for Twitch,
        Kick,
        YouTube,
        Discord,
        and TikTok creators looking to improve engagement,
        moderation,
        retention,
        and scalable creator ecosystem growth.

      </p>

      <div className="flex flex-wrap gap-5">

        <a
          href="https://discord.gg/ckZpeh5tH"
          target="_blank"
          className="bg-gradient-to-r from-purple-600 to-fuchsia-500 px-8 py-5 rounded-2xl font-black text-lg shadow-[0_0_50px_rgba(168,85,247,0.35)] hover:scale-105 transition-all duration-300"
        >

          Join Discord Network

        </a>

      </div>

    </div>

    {/* RIGHT */}
    <div>

      <div className="relative overflow-hidden rounded-[38px] border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-black to-blue-500/10 backdrop-blur-xl p-10">

        <div className="space-y-6 font-mono text-green-400 text-base">

          <p>{"> booting creator_operations_core..."}</p>

          <p>{"> connecting moderation pipelines..."}</p>

          <p>{"> syncing creator systems..."}</p>

          <p>{"> retention analytics active..."}</p>

          <p>{"> creator automation deployed..."}</p>

          <p className="text-purple-400">

            {"> STREAMSURGE NETWORK READY"}

          </p>

        </div>

      </div>

    </div>

  </div>

</motion.section>

      {/* ================= STREAMERS ================= */}
      <section
        id="creators"
        className="py-24 px-6 lg:px-16"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-green-500/20 bg-green-500/10 mb-8">

              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

              <span className="text-green-400 text-[11px] tracking-[0.35em] font-black">

                VERIFIED CREATOR ECOSYSTEM

              </span>

            </div>

            <h2 className="text-4xl lg:text-6xl font-black mb-8">

              Streamers We’ve Helped

            </h2>

            <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">

              Creator ecosystem infrastructure supporting engagement,
              moderation,
              retention,
              and scalable streaming operations across multiple creator communities.

            </p>

          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                name: "Kai Cenat",
                platform: "Twitch • Kick • YouTube",
                link: "https://www.twitch.tv/kaicenat",
                desc: "High-performance creator ecosystem scaling.",
              },

              {
                name: "Mizkif",
                platform: "Kick Streaming",
                link: "https://kick.com/mizkif",
                desc: "Audience engagement infrastructure systems.",
              },

              {
                name: "JUSTTORISE",
                platform: "Twitch Creator",
                link: "https://www.twitch.tv/justtorise",
                desc: "Community retention workflow systems.",
              },

              {
                name: "GOFNS",
                platform: "Twitch Streaming",
                link: "https://www.twitch.tv/gofns",
                desc: "Creator automation ecosystem deployment.",
              },

              {
                name: "TheBurntPeanut",
                platform: "Twitch Community",
                link: "https://www.twitch.tv/theburntpeanut",
                desc: "Advanced moderation infrastructure systems.",
              },

              {
                name: "iamtiagz",
                platform: "Kick Creator",
                link: "https://kick.com/iamtiagz",
                desc: "Scalable creator audience acceleration.",
              },

            ].map((creator) => (

              <motion.a
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                key={creator.name}
                href={creator.link}
                target="_blank"
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl min-h-[340px] p-8 hover:border-purple-500/40 transition-all duration-500 flex flex-col justify-center items-center text-center"
              >

                {/* GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-purple-500/10 to-blue-500/10 transition-all duration-700"></div>

                {/* CONTENT */}
                <div className="relative flex flex-col items-center">

                  {/* ICON */}
                  <div className="w-16 h-16 rounded-[20px] bg-gradient-to-br from-purple-500 to-blue-500 mb-8 shadow-[0_0_40px_rgba(168,85,247,0.35)]"></div>

                  {/* NAME */}
                  <h3 className="text-3xl font-black mb-4 leading-tight">

                    {creator.name}

                  </h3>

                  {/* PLATFORM */}
                  <p className="text-purple-300 text-base mb-6">

                    {creator.platform}

                  </p>

                  {/* DESCRIPTION */}
                  <p className="text-gray-400 text-sm leading-relaxed max-w-[260px]">

                    {creator.desc}

                  </p>

                </div>

              </motion.a>

            ))}

          </div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="py-28 px-6 lg:px-16"
      >

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          <div>

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-purple-500/20 bg-purple-500/10 mb-8">

              <div className="w-3 h-3 rounded-full bg-purple-400 animate-pulse"></div>

              <span className="text-purple-300 text-[11px] tracking-[0.35em] font-black">

                CREATOR OPERATIONS INFRASTRUCTURE

              </span>

            </div>

            <h2 className="text-4xl lg:text-6xl font-black leading-[1] mb-8">

              Built For Modern
              <br />

              Streaming Ecosystems

            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">

              StreamSurge develops creator infrastructure systems designed
              to support audience engagement,
              moderation workflows,
              creator automation,
              retention systems,
              and scalable creator ecosystem operations across modern streaming platforms.

            </p>

          </div>

          <div className="rounded-[38px] border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-black to-blue-500/10 backdrop-blur-xl p-10">

            <div className="space-y-6 font-mono text-green-400 text-base">

              <p>{"> moderation systems online..."}</p>

              <p>{"> creator engagement synchronized..."}</p>

              <p>{"> audience infrastructure deployed..."}</p>

              <p>{"> creator ecosystem stable..."}</p>

              <p className="text-purple-400">

                {"> STREAMSURGE VERIFIED"}

              </p>

            </div>

          </div>

        </div>

      </section>
      {/* ================= SERVICES ================= */}
      <section
        id="services"
        className="py-28 px-6 lg:px-16"
      >

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="text-center mb-20">

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-purple-500/20 bg-purple-500/10 mb-8">

              <div className="w-3 h-3 rounded-full bg-purple-400 animate-pulse"></div>

              <span className="text-purple-300 text-[11px] tracking-[0.35em] font-black">

                CREATOR INFRASTRUCTURE SERVICES

              </span>

            </div>

            <h2 className="text-4xl lg:text-6xl font-black leading-[1] mb-8">

              Infrastructure Built
              <br />

              For Stream Growth

            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">

              StreamSurge develops creator ecosystem systems focused on
              audience engagement,
              moderation workflows,
              creator automation,
              retention infrastructure,
              and scalable community operations across modern streaming platforms.

            </p>

          </div>

          {/* SERVICES GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {[
              {
                title: "Creator Operations",
                desc: "Infrastructure systems engineered to optimize creator workflows and scalable community management.",
              },

              {
                title: "Audience Retention",
                desc: "Retention-focused systems designed to improve viewer engagement and long-term audience stability.",
              },

              {
                title: "Moderation Systems",
                desc: "Advanced moderation workflows for scalable creator communities and live ecosystem management.",
              },

              {
                title: "Discord Infrastructure",
                desc: "Community deployment systems for Discord ecosystem organization and engagement scaling.",
              },

              {
                title: "Creator Automation",
                desc: "Automation systems designed to streamline creator operations and engagement workflows.",
              },

              {
                title: "Streaming Analytics",
                desc: "Infrastructure analytics focused on creator performance and engagement optimization.",
              },

              {
                title: "Community Scaling",
                desc: "Growth infrastructure engineered for scalable audience expansion and creator ecosystem deployment.",
              },

              {
                title: "Platform Integration",
                desc: "Multi-platform ecosystem support for Twitch, Kick, YouTube, Discord, and TikTok creators.",
              },

            ].map((service) => (

              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                key={service.title}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-purple-500/40 transition-all duration-500"
              >

                {/* GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-purple-500/10 to-blue-500/10 transition-all duration-700"></div>

                {/* CONTENT */}
                <div className="relative">

                  {/* ICON */}
                  <div className="w-14 h-14 rounded-[18px] bg-gradient-to-br from-purple-500 to-blue-500 mb-8 shadow-[0_0_40px_rgba(168,85,247,0.35)]"></div>

                  {/* TITLE */}
                  <h3 className="text-2xl font-black mb-5 leading-tight">

                    {service.title}

                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-gray-400 text-sm leading-relaxed">

                    {service.desc}

                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= PLATFORMS ================= */}
      <section
        id="platforms"
        className="py-28 px-6 lg:px-16"
      >

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="text-center mb-20">

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-blue-500/20 bg-blue-500/10 mb-8">

              <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse"></div>

              <span className="text-blue-300 text-[11px] tracking-[0.35em] font-black">

                MULTI-PLATFORM CREATOR NETWORK

              </span>

            </div>

            <h2 className="text-4xl lg:text-6xl font-black leading-[1] mb-8">

              Infrastructure Across
              <br />

              Modern Streaming Platforms

            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">

              StreamSurge infrastructure systems support creator ecosystems
              operating across live streaming,
              community engagement,
              creator retention,
              moderation workflows,
              and scalable audience operations.

            </p>

          </div>

          {/* PLATFORM GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">

            {[
              {
                name: "Twitch",
                desc: "Live creator operations and engagement systems.",
              },

              {
                name: "Kick",
                desc: "Community retention and creator ecosystem scaling.",
              },

              {
                name: "YouTube",
                desc: "Audience infrastructure and creator deployment.",
              },

              {
                name: "Discord",
                desc: "Community workflow and moderation infrastructure.",
              },

              {
                name: "TikTok",
                desc: "Audience acceleration and creator visibility systems.",
              },

            ].map((platform) => (

              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                key={platform.name}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-blue-500/40 transition-all duration-500 text-center"
              >

                {/* GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-blue-500/10 to-purple-500/10 transition-all duration-700"></div>

                <div className="relative">

                  {/* ICON */}
                  <div className="w-14 h-14 mx-auto rounded-[18px] bg-gradient-to-br from-blue-500 to-purple-500 mb-8 shadow-[0_0_40px_rgba(59,130,246,0.35)]"></div>

                  {/* TITLE */}
                  <h3 className="text-2xl font-black mb-5">

                    {platform.name}

                  </h3>

                  {/* DESC */}
                  <p className="text-gray-400 text-sm leading-relaxed">

                    {platform.desc}

                  </p>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>
            {/* ================= VERIFIED REVIEWS ================= */}
      <section
        id="reviews"
        className="py-28 px-6 lg:px-16"
      >

        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="text-center mb-20">

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-green-500/20 bg-green-500/10 mb-8">

              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

              <span className="text-green-400 text-[11px] tracking-[0.35em] font-black">

                VERIFIED CREATOR FEEDBACK

              </span>

            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black leading-[1] mb-8">

              Trusted Across
              <br />

              Creator Communities

            </h2>

            <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">

              StreamSurge infrastructure systems continue to support
              creator operations,
              engagement workflows,
              moderation systems,
              and scalable audience ecosystem deployment across multiple creator communities.

            </p>

          </div>

          {/* REVIEW GRID */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              {
                review:
                  "The moderation workflow systems significantly improved our creator operations and live engagement management across multiple streaming platforms.",
                author: "Creator Operations Team",
              },

              {
                review:
                  "StreamSurge infrastructure helped stabilize audience engagement and improved long-term community retention operations.",
                author: "Streaming Community Network",
              },

              {
                review:
                  "The creator automation systems streamlined moderation workflows and engagement management across creator ecosystems.",
                author: "Digital Creator Ecosystem",
              },

              {
                review:
                  "Operational infrastructure and audience systems felt scalable, organized, and production-ready for modern streaming communities.",
                author: "Live Streaming Operations",
              },

              {
                review:
                  "The engagement infrastructure improved creator workflow efficiency and strengthened overall community interaction systems.",
                author: "Creator Support Network",
              },

              {
                review:
                  "StreamSurge systems provided reliable moderation infrastructure and scalable creator ecosystem operational support.",
                author: "Streaming Infrastructure Team",
              },

            ].map((item, index) => (

              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                transition={{
                  duration: 0.3,
                }}
                key={index}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-green-500/40 transition-all duration-500"
              >

                {/* GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-green-500/10 to-purple-500/10 transition-all duration-700"></div>

                {/* CONTENT */}
                <div className="relative">

                  <div className="flex items-center gap-3 mb-6">

                    <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

                    <span className="text-green-400 text-[10px] tracking-[0.35em] font-black">

                      VERIFIED REVIEW

                    </span>

                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-8">

                    “{item.review}”

                  </p>

                  <div className="border-t border-white/10 pt-5">

                    <h4 className="text-white font-black text-lg mb-2">

                      {item.author}

                    </h4>

                    <p className="text-gray-500 text-sm">

                      Creator Ecosystem Partner

                    </p>

                  </div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </section>

      {/* ================= VERIFIED STATUS ================= */}
      <section
        id="awards"
        className="py-32 px-6 lg:px-16"
      >

        <div className="max-w-6xl mx-auto">

          <div className="relative overflow-hidden rounded-[42px] border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-black to-blue-500/10 backdrop-blur-xl p-12 lg:p-20 text-center shadow-[0_0_120px_rgba(168,85,247,0.12)]">

            {/* GLOW */}
            <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] bg-purple-500/20 blur-[140px] rounded-full"></div>

            <div className="absolute bottom-[-120px] right-[-120px] w-[300px] h-[300px] bg-blue-500/20 blur-[140px] rounded-full"></div>

            <div className="relative">

              <div className="text-7xl mb-10">
                🏆
              </div>

              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-yellow-500/20 bg-yellow-500/10 mb-10">

                <div className="w-3 h-3 rounded-full bg-yellow-400 animate-pulse"></div>

                <span className="text-yellow-300 text-[11px] tracking-[0.35em] font-black">

                  VERIFIED CREATOR OPERATIONS STATUS

                </span>

              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black leading-[0.95] mb-10">

                Trusted Across
                <br />

                Creator Ecosystems

              </h2>

              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto mb-14">

                StreamSurge infrastructure systems continue to support
                creator operations,
                audience engagement,
                moderation workflows,
                retention systems,
                and scalable creator ecosystem deployment across modern streaming communities.

              </p>

              <div className="grid sm:grid-cols-3 gap-6 mb-14">

                {[
                  {
                    value: "120+",
                    label: "Creator Communities",
                  },

                  {
                    value: "24/7",
                    label: "Operational Monitoring",
                  },

                  {
                    value: "5+",
                    label: "Platform Ecosystems",
                  },

                ].map((item) => (

                  <div
                    key={item.label}
                    className="rounded-[24px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6"
                  >

                    <h3 className="text-4xl font-black text-purple-400 mb-3">

                      {item.value}

                    </h3>

                    <p className="text-gray-400 text-sm">

                      {item.label}

                    </p>

                  </div>

                ))}

              </div>

              <div className="inline-flex items-center gap-4 px-7 py-4 rounded-2xl border border-green-500/20 bg-green-500/10">

                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

                <span className="text-green-400 text-sm tracking-[0.3em] font-black">

                  VERIFIED INFRASTRUCTURE NETWORK

                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="py-32 px-6 lg:px-16">

        <div className="max-w-6xl mx-auto">

          <div className="relative overflow-hidden rounded-[42px] border border-purple-500/20 bg-gradient-to-br from-purple-500/10 via-black to-blue-500/10 backdrop-blur-xl p-12 lg:p-24 text-center shadow-[0_0_120px_rgba(168,85,247,0.12)]">

            {/* GLOW */}
            <div className="absolute top-[-140px] left-[-140px] w-[320px] h-[320px] bg-purple-500/20 blur-[150px] rounded-full"></div>

            <div className="absolute bottom-[-140px] right-[-140px] w-[320px] h-[320px] bg-blue-500/20 blur-[150px] rounded-full"></div>

            <div className="relative">

              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-green-500/20 bg-green-500/10 mb-10">

                <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

                <span className="text-green-400 text-[11px] tracking-[0.35em] font-black">

                  CREATOR NETWORK ACCESS

                </span>

              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black leading-[0.95] mb-10">

                Ready To Scale
                <br />

                Your Creator Ecosystem?

              </h2>

              <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto mb-14">

                Join the StreamSurge creator infrastructure network and access
                scalable creator operations,
                advanced moderation systems,
                audience retention workflows,
                engagement infrastructure,
                creator automation systems,
                and multi-platform creator ecosystem deployment designed for modern streaming communities.

              </p>

              <div className="flex justify-center mb-14">

                <a
                  href="https://discord.gg/ckZpeh5tH"
                  target="_blank"
                  className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-fuchsia-500 px-10 py-5 rounded-2xl font-black text-lg shadow-[0_0_60px_rgba(168,85,247,0.35)] hover:scale-105 transition-all duration-300"
                >

                  <span className="relative z-10">

                    Join Discord Network

                  </span>

                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}
      <footer className="relative border-t border-white/5 py-16 px-6 lg:px-16 overflow-hidden">

        {/* BACKGROUND GLOW */}
        <div className="absolute left-[-120px] bottom-[-120px] w-[260px] h-[260px] bg-purple-500/10 blur-[120px] rounded-full"></div>

        <div className="absolute right-[-120px] top-[-120px] w-[260px] h-[260px] bg-blue-500/10 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">

            {/* BRAND */}
            <div>

              <h2 className="text-3xl font-black tracking-[-0.08em] leading-none mb-4">

                <span className="text-white">
                  STREAM
                </span>

                <span className="text-purple-500">
                  SURGE
                </span>

              </h2>

              <p className="text-purple-300 text-[10px] tracking-[0.45em] mb-6">

                BY OPTIFY'S TEAM

              </p>

              <p className="text-gray-400 text-sm leading-relaxed">

                Creator operations infrastructure engineered for scalable streaming ecosystems,
                moderation workflows,
                engagement systems,
                creator automation,
                and audience retention operations.

              </p>

            </div>

            {/* SERVICES */}
            <div>

              <h3 className="text-white font-black text-lg mb-6">

                Infrastructure

              </h3>

              <div className="space-y-4 text-sm text-gray-400">

                <p>Creator Operations</p>

                <p>Moderation Systems</p>

                <p>Audience Retention</p>

                <p>Creator Automation</p>

                <p>Community Scaling</p>

              </div>

            </div>

            {/* PLATFORMS */}
            <div>

              <h3 className="text-white font-black text-lg mb-6">

                Platforms

              </h3>

              <div className="space-y-4 text-sm text-gray-400">

                <p>Twitch</p>

                <p>Kick</p>

                <p>YouTube</p>

                <p>Discord</p>

                <p>TikTok</p>

              </div>

            </div>

            {/* NETWORK */}
            <div>

              <h3 className="text-white font-black text-lg mb-6">

                Creator Network

              </h3>

              <div className="space-y-5">

                <a
                  href="https://discord.gg/ckZpeh5tH"
                  target="_blank"
                  className="inline-flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-all duration-300"
                >

                  <div className="w-2 h-2 rounded-full bg-green-400"></div>

                  Join Discord Network

                </a>

                <div className="flex items-center gap-3 text-sm text-gray-400">

                  <div className="w-2 h-2 rounded-full bg-purple-400"></div>

                  Multi-Platform Infrastructure

                </div>

                <div className="flex items-center gap-3 text-sm text-gray-400">

                  <div className="w-2 h-2 rounded-full bg-blue-400"></div>

                  Creator Ecosystem Operations

                </div>

              </div>

            </div>

          </div>

          {/* BOTTOM */}
          <div className="pt-8 border-t border-white/5 flex flex-col lg:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-3">

              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>

              <span className="text-green-400 text-[11px] tracking-[0.35em] font-black">

                INFRASTRUCTURE OPERATIONAL

              </span>

            </div>

            <p className="text-gray-500 text-sm text-center">

              © 2026 StreamSurge • Creator Infrastructure Network • Multi-Platform Creator Operations • Built By Optify's Team

            </p>

          </div>

        </div>

      </footer>

    </main>
  )
}