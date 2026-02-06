import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import image1 from '@/image/1.avif';
import image2 from '@/image/2.avif';
import image3 from '@/image/3.avif';
import image4 from '@/image/4.avif';
import image5 from '@/image/5.avif';
import image6 from '@/image/6.avif';

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    {
      title: "Hair Cut",
      images: [
        "https://femina.wwmindia.com/photogallery/2025/jan/haircut-217376269591737627335.jpg",
        "https://images.squarespace-cdn.com/content/v1/633c62a0f0e6e662d4794c5a/5ddefa7d-8d9f-4c91-b790-f78984f6a9b1/long+haircuts+for+thick+hair.jpg?format=1500w",
        "https://i0.wp.com/therighthairstyles.com/wp-content/uploads/2014/05/3-medium-choppy-cut-for-thick-curly-hair.jpg?w=500&ssl=1",
        "https://www.fabmood.com/inspiration/wp-content/uploads/2024/01/bob-haircut-styles-74.jpg"
      ]
    },
    {
      title: "Hair Care",
      images: [
        "https://femina.wwmindia.com/content/2018/nov/homemade-hair-care-tips-are-shampooing-depends-on-your-scalp-texture-and-the-nature-of-your-hair.jpg",
        "https://www.muddsalonspa.com/wp-content/uploads/2020/06/Oil-Massage.jpeg",
        "https://www.laifentech.com/cdn/shop/articles/dandruff-treatment_2600x1200_crop_center.webp?v=1707293462",
        "https://headspatoronto.ca/wp-content/uploads/2025/02/head-spa-and-massage-1.jpg"
      ]
    },
    {
      title: "Blowout / Styling",
      images: [
        "https://images.squarespace-cdn.com/content/v1/633c62a0f0e6e662d4794c5a/9aa6ccae-93af-4da0-aba0-04e8f81e521d/iconic-90s-blowout-hairstyle.jpg?format=1500w",
        "https://toniandguysalon.in/wp-content/uploads/2025/05/Untitled-design-40.jpg",
        "https://www.ontheavenuewaco.com/wp-content/uploads/2025/09/Soft-Wavy-Finish.webp",
        "https://charlesifergan.com/wp-content/uploads/2023/10/CI_blogpost_2023_Sept19_allsocial_blogphoto-1-846x846.jpg"
      ]
    },
    {
      title: "Hair Color",
      images: [
        image4,
        "https://wella.bynder.com/transform/cc516834-032e-484b-b954-6b5b1f1a38c4/WellaPro_Blog_2025_FallColorTrends_image7_US?io=transform:fit,width:1920&quality=85",
        "https://i0.wp.com/therighthairstyles.com/wp-content/uploads/2015/08/12-thick-brown-hair-with-subtle-highlights.jpg?fit=1080%2C1343&ssl=1",
        "https://i0.wp.com/therighthairstyles.com/wp-content/uploads/2014/03/1-strawberry-blonde-highlights-on-chocolate-hair.jpg?fit=1080%2C1350&ssl=1"
      ]
    },
    {
      title: "Highlights / Balayage",
      images: [
        "https://i0.wp.com/therighthairstyles.com/wp-content/uploads/2015/08/7-long-caramel-balayage-for-brunettes.jpg?resize=750%2C937&ssl=1",
        "https://uk.wella.professionalstore.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F045r8o938mua%2F42tF8UgpcoAVExcRkyaoMf%2Feb1fe37b3f07fa1e12f7f679c5843814%2FPhoto_of_the_back_of_a_woman_s_head_with_long_black_hair_and_brown_balayage__created_using_Wella_Professionals.jpg&w=1024&q=75",
        "https://braeusa.myshopify.com/cdn/shop/articles/9838A42E-B0CD-4651-948F-5ED1C44B7CCC.jpg?v=1634680241&width=750",
        "https://www.redken.com/on/demandware.static/-/Sites-redken-us-Library/default/dw78ffcf79/images/blog/haircolor/Redken-Recipe-146-Color.me.madddd-Without-Formula.jpg"
      ]
    },
    {
      title: "Texture / Protein Treatment",
      images: [
        image6,
        "https://newrootsskinhairlaser.com/wp-content/uploads/2025/08/Nanoplastia-hair-treatment_Blog.webp?seraph_accel_ai=m.2wzyygx12vggoc0wkwk0484gc-360&n=fcJMbfBIaStqRqbYPfoQg",
        "https://www.byrdie.com/thmb/o_87IOy9sLjbHwiPWWThhTVvxKw=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/proteintreatment-f74da8f1d7fd46c5bcac552435724cc2.png",
        "https://www.muddsalonspa.com/wp-content/uploads/2020/01/Hair-Protein-Treatment.jpg"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Portfolio - Glamour Touch Salon & Academy</title>
        <meta name="description" content="Explore our portfolio of beautiful transformations in hair, makeup, and academy expertise at Glamour Touch." />
      </Helmet>

      <div className="min-h-screen pt-20 bg-offwhite">
        {/* Header */}
        <section className="py-24 text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-gold/[0.02]"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto relative z-10"
          >
            <span className="text-gold-dark font-poppins font-bold uppercase tracking-[0.5em] text-[10px] mb-4 block">Visual Excellence</span>
            <h1 className="text-5xl md:text-8xl font-playfair font-bold text-luxuryText mb-6 tracking-tight">Our <span className="text-gold-gradient italic">Portfolio</span></h1>
            <div className="w-24 h-1 bg-gold-gradient mx-auto rounded-full mb-8"></div>
            <p className="text-luxuryTextSecondary text-xl font-poppins font-light italic">A decade of master transformations and artistic perfection.</p>
          </motion.div>
        </section>

        {/* Gallery Grid */}
        <div className="max-w-7xl mx-auto px-4 pb-32 space-y-32">
          {categories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.8 }}
            >
              <div className="flex items-center gap-8 mb-12">
                <div className="h-px bg-gold-gradient opacity-20 flex-1"></div>
                <h2 className="text-2xl md:text-3xl font-playfair font-bold text-luxuryText uppercase tracking-[0.2em]">{category.title}</h2>
                <div className="h-px bg-gold-gradient opacity-20 flex-1"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.images.map((img, imgIndex) => (
                  <motion.div
                    key={imgIndex}
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="luxury-card group relative h-96 overflow-hidden cursor-pointer p-1 hover:shadow-[0_0_30px_rgba(182,143,64,0.3)]"
                    onClick={() => setSelectedImage(img)}
                  >
                    <div className="relative w-full h-full overflow-hidden rounded-[18px]">
                      <img
                        src={img}
                        alt={`${category.title} ${imgIndex + 1}`}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gold-gradient opacity-0 group-hover:opacity-40 transition-opacity duration-500 flex flex-col items-center justify-center gap-4 backdrop-blur-[2px]">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-gold-dark shadow-luxury scale-50 group-hover:scale-100 transition-transform duration-500">
                          <ZoomIn size={32} />
                        </div>
                        <span className="text-white text-[10px] font-poppins font-bold uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">View Masterpiece</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors p-2 bg-white/10 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-[85vh] rounded-[20px] shadow-2xl border border-gold/20"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </div>
    </>
  );
};

export default GalleryPage;