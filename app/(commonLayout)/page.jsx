import { getAllOffers, getCategories, getSliders, getFeaturedProducts, getFeaturedCategories, getBlogs } from "@/lib/fetchApis";
import Container from "../components/Common/Container";
import TopSlider from "../components/Home/Hero/TopSlider";
import OfferSlider from "../components/Home/OfferSlider/OfferSlider";
import BestsellerSlider from "../components/Home/BestsellerSlider";
import LifeStyleSection from "../components/Home/LifeStyleSection";
import CategoryGrid from "../components/Home/CategoryGrid";
import CollectionMasonry from "../components/Home/CollectionMasonry";
import HomeBlogs from "../components/Home/HomeBlogs";
import JourneySection from "../components/Home/JourneySection";
import MoreCategories from "../components/Home/MoreCategories/MoreCategories";

export default async function Home() {

  const heroSliders = await getSliders();
  const productCategories = await getCategories("product_categories") || [];
  const productFeaturedCategories = await getFeaturedCategories("product_categories") || [];
  const offersSlider = await getAllOffers();
  const featuredProducts = await getFeaturedProducts();
  const blogs = await getBlogs()

  // console.log("productFeaturedCategories",productFeaturedCategories)
  // console.log("blogs", blogs)

  const filteredOffers = offersSlider?.filter((item) => item?.is_special === true);

  const demoData = {
    lifestyle: {
      title: "Eid Collection 25",
      discoverLink: "/products",
      items: [
        {
          image: "https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?auto=format&fit=crop&q=80&w=1200",
          link: "/products",
          alt: "Artisan Leather Bags"
        },
        {
          image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1200",
          link: "/products",
          alt: "Premium Leather Piece"
        }
      ],
      featuredBox: {
        title: "Timeless Craft",
        text: "Leather is not just a material, it's an heirloom that matures with time and adventure."
      }
    },
    categoryGrid: {
      categories: [
        { name: "Handbag", icon: "Briefcase", count: "120+" },
        { name: "Backpack", icon: "ShoppingBag", count: "45+" },
        { name: "Travel Bag", icon: "Luggage", count: "18+" },
        { name: "Wallets", icon: "Wallet", count: "60+" },
        { name: "Shoes", icon: "Footprints", count: "25+" },
        { name: "Belts", icon: "Heart", count: "15+" }
      ],
      featured: {
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Functional!",
        subtitle: "Collection",
        link: "/products"
      }
    },
    collectionMasonry: [
      {
        title: "WOMEN",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1200",
        link: "/products/women",
        grid: "col-span-12 lg:col-span-8 row-span-2 min-h-[500px] lg:h-full",
        isLarge: true,
      },
      {
        title: "Handbag",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1200",
        link: "/products/handbag",
        grid: "col-span-6 lg:col-span-4 h-[250px]",
      },
      {
        title: "Wallets & Accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=1200",
        link: "/products/accessories",
        grid: "col-span-6 lg:col-span-4 h-[250px]",
      },
      {
        title: "Shoulder Bag",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=1200",
        link: "/products/shoulder-bag",
        grid: "col-span-6 lg:col-span-4 h-[250px]",
      },
      {
        title: "Backpack",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1200",
        link: "/products/backpack",
        grid: "col-span-6 lg:col-span-4 h-[250px]",
      },
      {
        title: "MEN",
        image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=1200",
        link: "/products/men",
        grid: "col-span-12 lg:col-span-4 row-span-2 min-h-[500px] lg:h-full lg:-mt-[250px]",
        isLarge: true,
      }
    ],
    blogs: [
      {
        title: "The Art of Handcrafting Leather: A Journey from Raw Hide to Timeless Pieces",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1200",
        link: "/blogs/handcrafting-leather",
        size: "large",
        category: "Artisan Notes",
        date: "Oct 24, 2026"
      },
      {
        title: "Leather Maintenance 101: Keeping Your Heirloom as Fresh as New",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1200",
        link: "/blogs/leather-care",
        size: "small",
        category: "Care Guide",
        date: "Sep 12, 2026"
      },
      {
        title: "5 Essential Leather Bags Every Modern Woman Should Own",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&q=80&w=1200",
        link: "/blogs/essential-bags",
        size: "small",
        category: "Fashion",
        date: "Aug 05, 2026"
      }
    ],
    journey: {
      workshop: {
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200",
        subtitle: "Our Legacy",
        title: "Come and Visit\nOur Journey?",
        link: "/about",
        buttonText: "Discover More"
      },
      store: {
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=1200",
        subtitle: "Reach Us",
        title: "Store\nLocator",
        link: "/contact-us",
        buttonText: "Find a Location"
      }
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <TopSlider heroSliders={heroSliders} />

      {/* 2. Offers Slider (Conditional) */}
      {/* {filteredOffers?.length > 0 && (
        <div className="py-8 bg-[var(--ml-cream)]">
          <Container>
            <OfferSlider offersSlider={filteredOffers} />
          </Container>
        </div>
      )} */}

      {/* 3. Bestseller Carousel Section */}
      <BestsellerSlider products={featuredProducts} />

      {/* 4. Eid Collection / Life Style Section */}
      <LifeStyleSection data={demoData.lifestyle} />

      {/* 5. Category Focus Section */}
      <CategoryGrid
        productFeaturedCategories={productFeaturedCategories}
        data={demoData.categoryGrid} />

      {/* 6. Collection Masonry (Women/Men Grid) */}
      <MoreCategories
        productCategories={productCategories}
        data={demoData.collectionMasonry} />

      {/* 7. Artisan Stories / Blogs */}
      <HomeBlogs
        blogs={blogs

        }
      />

      {/* 8. Journey and Store Locator */}
      <JourneySection data={demoData.journey} />
    </div>
  );
}
