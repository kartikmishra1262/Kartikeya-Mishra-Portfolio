import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

interface Project {
  number: string;
  category: string;
  name: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  figmaUrl: string;
}

const PROJECTS: Project[] = [
  {
    number: '01',
    category: 'Personal',
    name: 'Playtube',
    col1Image1: '/Projects/Playtube/PTmockup1.jpg',
    col1Image2: '/Projects/Playtube/PTmockup2.jpg',
    col2Image: '/Projects/Playtube/PTmockup3.jpg',
    figmaUrl:
      'https://www.figma.com/design/PAYHmsQjQmwSzo6Sr2mhEs/PlayTube-Web-Design?node-id=0-1',
  },
  {
    number: '02',
    category: 'Personal',
    name: 'Jobsy',
    col1Image1: '/Projects/Jobsy/Jobsymockup1.jpg',
    col1Image2: '/Projects/Jobsy/Jobsymockup2.jpg',
    col2Image: '/Projects/Jobsy/Jobsymockup3.jpg',
    figmaUrl:
      'https://www.figma.com/design/z2MLGSABA3gr3jrt51qh21/Freelance-Job-Website-Design-Source-File?node-id=43-3718',
  },
  {
    number: '03',
    category: 'Personal',
    name: 'Eradio',
    col1Image1: '/Projects/Eradio/Eradiomockup1.png',
    col1Image2: '/Projects/Eradio/Eradiomockup2.png',
    col2Image: '/Projects/Eradio/Eradiomockup3.png',
    figmaUrl:
      'https://www.figma.com/design/Jr3a53gRk396XenOkWUAvm/ERadio---2025-Advanced-Mobile-Design-Course--Community-?node-id=0-1',
  },
  {
    number: '04',
    category: 'Recruitment Assignment',
    name: 'Credhive',
    col1Image1: '/Projects/Credhive/Credhivemockup1.jpg',
    col1Image2: '/Projects/Credhive/Credhivemockup2.jpg',
    col2Image: '/Projects/Credhive/Credhivemockup3.jpg',
    figmaUrl:
      'https://www.figma.com/design/SdEElY9YjlaFsqcKxPQNWs/credhive.in-Redesign-Web?node-id=0-1&p=f&t=TOy9Mq7QnNqAZOEn-0',
  },
  {
    number: '05',
    category: 'Recruitment Assignment',
    name: 'Greedy Adventures',
    col1Image1: '/Projects/GreedyAdventures/Greedymockup1.jpg',
    col1Image2: '/Projects/GreedyAdventures/Greedymockup2.jpg',
    col2Image: '/Projects/GreedyAdventures/Greedymockup3.jpg',
    figmaUrl:
      'https://www.figma.com/design/QqqawDl3zNt0OXzzlqUD32/Greedy-Adventures-Web-Redesign?node-id=0-1&p=f&t=62TkzVJWTvcSrL6x-0',
  },
];

const TOTAL_CARDS = PROJECTS.length;

const IMG_RADIUS =
  'rounded-[20px] sm:rounded-[28px] md:rounded-[34px]';

/* =========================================================
   PROJECT IMAGE
   Preserves the original image aspect ratio.
========================================================= */

function ProjectImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div
      className={`
        group/image
        relative
        w-full
        shrink-0
        overflow-hidden
        bg-[#111111]
        ${IMG_RADIUS}
      `}
    >
      <img
        src={src}
        alt={alt}
        className="
          block
          h-auto
          w-full
          object-contain
          transition-transform
          duration-700
          ease-out
          group-hover/image:scale-[1.02]
        "
        loading="lazy"
      />

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-black/0
          transition-colors
          duration-500
          group-hover/image:bg-black/[0.04]
        "
      />
    </div>
  );
}

/* =========================================================
   PROJECT CARD
========================================================= */

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale =
    1 - (TOTAL_CARDS - 1 - index) * 0.03;

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, targetScale]
  );

  return (
    <div
      ref={cardRef}
      className="
        sticky
        top-0
        flex
        min-h-screen
        items-center
        justify-center
        py-5
        sm:py-6
        md:py-8
      "
      style={{
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          backgroundColor: '#0C0C0C',
        }}
        className="
          group/card
          flex
          w-full
          flex-col
          gap-4
          overflow-hidden
          rounded-[28px]
          border
          border-[#D7E2EA]/55
          p-3

          sm:gap-5
          sm:rounded-[36px]
          sm:p-5

          md:gap-6
          md:rounded-[44px]
          md:p-7
        "
      >
        {/* TOP ROW */}

        <div
          className="
            flex
            shrink-0
            flex-wrap
            items-center
            justify-between
            gap-4
            border-b
            border-[#D7E2EA]/10
            pb-4
            sm:pb-5
          "
        >
          <div className="flex min-w-0 items-center gap-4 sm:gap-6 md:gap-8">
            {/* PROJECT NUMBER */}

            <span
              className="
                shrink-0
                font-black
                text-[#D7E2EA]/30
              "
              style={{
                fontSize: 'clamp(3rem, 7vw, 90px)',
                lineHeight: 0.8,
              }}
            >
              {project.number.split('').map((digit, digitIndex) => (
                <span
                  key={digitIndex}
                  style={{
                    marginRight:
                      digitIndex === 0 ? '3px' : '0',
                  }}
                >
                  {digit}
                </span>
              ))}
            </span>

            {/* PROJECT DETAILS */}

            <div className="min-w-0">
              <div className="mb-2 flex items-center gap-2.5">
                <span className="h-[5px] w-[5px] rounded-full bg-[#D7E2EA]/50" />

                <span
                  className="
                    text-[9px]
                    font-semibold
                    uppercase
                    tracking-[0.28em]
                    text-[#D7E2EA]/45
                    sm:text-[10px]
                  "
                >
                  {project.category}
                </span>
              </div>

              <h3
                className="
                  font-bold
                  uppercase
                  tracking-[0.015em]
                  text-[#D7E2EA]
                "
                style={{
                  fontSize: 'clamp(1.35rem, 2.8vw, 2.7rem)',
                  lineHeight: 1,
                }}
              >
                {project.name}
              </h3>
            </div>
          </div>

          {/* LIVE PROJECT BUTTON */}

          <LiveProjectButton href={project.figmaUrl} />
        </div>

        {/* IMAGE GRID */}

        <div
          className="
            flex
            w-full
            items-stretch
            gap-2
            sm:gap-3
            md:gap-4
          "
        >
          {/* LEFT COLUMN: TWO STACKED IMAGES */}

          <div
            className="
              flex
              w-[39%]
              min-w-0
              flex-col
              justify-center
              gap-2
              sm:gap-3
              md:gap-4
            "
          >
            <ProjectImage
              src={project.col1Image1}
              alt={`${project.name} preview 1`}
            />

            <ProjectImage
              src={project.col1Image2}
              alt={`${project.name} preview 2`}
            />
          </div>

          {/* RIGHT COLUMN: THIRD IMAGE */}

          <div
            className="
              flex
              w-[61%]
              min-w-0
              shrink-0
              items-center
              justify-center
              self-stretch
            "
          >
            <ProjectImage
              src={project.col2Image}
              alt={`${project.name} preview 3`}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   PROJECTS SECTION
========================================================= */

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="
        relative
        z-10
        -mt-10
        w-full
        rounded-t-[40px]
        bg-[#0C0C0C]
        px-5
        pb-20
        pt-20

        sm:-mt-12
        sm:rounded-t-[50px]
        sm:px-8
        sm:pb-24
        sm:pt-24

        md:-mt-14
        md:rounded-t-[60px]
        md:px-10
        md:pb-32
        md:pt-28
      "
    >
      {/* SECTION HEADING */}

      <FadeIn delay={0} y={30}>
        <h2
          className="
            hero-heading
            text-center
            font-black
            uppercase
            tracking-[0.02em]
            text-[#D7E2EA]
          "
          style={{
            fontSize: 'clamp(3.5rem, 11vw, 155px)',
            lineHeight: 0.84,
          }}
        >
          Project
        </h2>
      </FadeIn>

      {/* DECORATIVE DETAIL */}

      <FadeIn delay={0.08} y={15}>
        <div
          className="
            mx-auto
            mb-4
            mt-9
            flex
            max-w-[130px]
            items-center
            gap-3
            sm:mt-10
          "
        >
          <span className="h-px flex-1 bg-[#D7E2EA]/15" />

          <span className="h-[4px] w-[4px] rotate-45 bg-[#D7E2EA]/45" />

          <span className="h-px flex-1 bg-[#D7E2EA]/15" />
        </div>
      </FadeIn>

      {/* PROJECT CARDS */}

      <div className="relative mx-auto max-w-6xl">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}