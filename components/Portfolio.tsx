"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { portfolioItems } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">

        <motion.div
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold">Portfolio</h2>
          <p className="mt-2 text-gray-600">
            Beberapa project terbaik yang pernah saya kerjakan
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/portfolio/${item.slug}`}
                className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 w-full overflow-hidden">

                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.4 }}
                    className="h-full w-full"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                </div>

                <div className="p-5">
                  <p className="text-sm font-medium text-blue-600">
                    {item.category}
                  </p>

                  <h3 className="mt-2 text-xl font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-600">
                    {item.shortDescription}
                  </p>

                  <motion.div
                    className="mt-4 text-sm font-medium text-black"
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.2 }}
                  >
                    Lihat Detail →
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}