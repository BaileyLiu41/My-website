"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import SocialLinks from '@/components/SocialLinks';

export default function Home() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-tea-golden-400 shadow-lg bg-gray-200 flex items-center justify-center">
            <Image
              src="/profile.JPG"
              alt="Profile"
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl font-bold text-dark-grey mb-4"
        >
          Hello, I'm Bailey
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto"
        >
          An Information & Computer Engineering student at the University of Cambridge. I love music, sports, and learning new things.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <SocialLinks />
        </motion.div>
      </section>

      {/* About Me Section */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-lg shadow-lg p-8 border-2 border-tea-golden-200"
        >
          <h2 className="text-3xl font-bold text-dark-grey mb-6">About Me</h2>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            {/* <p>
              I'm a creative professional with a passion for innovation and problem-solving. My journey has been shaped
              by curiosity and a relentless drive to learn and grow.
            </p>

            <p>
              With a background in [your field], I specialize in [your specialties]. I believe in the power of collaboration
              and the importance of creating work that makes a positive impact.
            </p>

            <p>
              When I'm not working on projects, you can find me exploring new technologies, reading, or enjoying the
              outdoors. I'm always excited to connect with like-minded individuals and explore new opportunities.
            </p>

            <p>
              Feel free to reach out if you'd like to collaborate, chat about ideas, or just say hello!
            </p> */}
          </div>
        </motion.div>

        {/* View Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-8"
        >
          <Link
            href="/projects"
            className="inline-block px-8 py-3 bg-tea-golden-400 text-white font-semibold rounded-lg shadow-md hover:bg-tea-golden-500 transition-colors duration-300"
          >
            View My Projects
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
