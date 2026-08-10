import { motion } from "framer-motion";

import bmwFront from "../assets/images/bmw-front.jpg";
import bmwSide from "../assets/images/bmw-side.jpg";
import bmwRear from "../assets/images/bmw-rear.jpg";
import bmwDetail from "../assets/images/bmw-detail.jpg";

export default function Gallery({ darkMode }) {
  const images = [
    {
      src: bmwFront,
      title: "Front Design",
      category: "Exterior",
      className: "md:col-span-2 md:row-span-2",
    },
    {
      src: bmwSide,
      title: "Powerful Profile",
      category: "Design",
      className: "",
    },
    {
      src: bmwRear,
      title: "Signature Rear",
      category: "Details",
      className: "",
    },
    {
      src: bmwDetail,
      title: "Built With Purpose",
      category: "Craftsmanship",
      className: "md:col-span-2",
    },
  ];

  return (
    <section
      id="gallery"
      className={`px-6 py-32 transition-colors duration-700 md:px-10 ${
        darkMode
          ? "bg-[#050505] text-white"
          : "bg-[#e8e9eb] text-[#111111]"
      }`}
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-xs uppercase tracking-[0.5em] opacity-40">
            Gallery
          </p>

          <h2 className="mt-5 text-5xl font-bold tracking-tight md:text-7xl">
            Designed to be seen.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 opacity-60 md:text-lg">
            Every angle reveals another expression of
            performance, precision and character.
          </p>
        </motion.div>

        {/* Gallery */}

        <div className="mt-20 grid auto-rows-[260px] gap-4 md:grid-cols-4">

          {images.map((image, index) => (
            <motion.div
              key={image.title}
              initial={{
                opacity: 0,
                y: 60,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.8,
                delay: index * 0.12,
              }}
              className={`group relative overflow-hidden rounded-[2rem] ${image.className}`}
            >
              {/* Image */}

              <img
                src={image.src}
                alt={image.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              {/* Content */}

              <div className="absolute bottom-0 left-0 p-7 text-white">
                <p className="text-[10px] uppercase tracking-[0.4em] opacity-60">
                  {image.category}
                </p>

                <h3 className="mt-2 text-2xl font-semibold">
                  {image.title}
                </h3>
              </div>

              {/* Corner arrow */}

              <span className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                ↗
              </span>
            </motion.div>
          ))}

        </div>

        {/* Bottom statement */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
          className="mt-20"
        >
          <p className="max-w-4xl text-3xl font-medium leading-tight opacity-80 md:text-5xl">
            From every angle, the M4 makes
            performance visible.
          </p>
        </motion.div>

      </div>
    </section>
  );
}