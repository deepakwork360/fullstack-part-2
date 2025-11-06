import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

interface WishlistStore {
  wishlist: WishlistItem[];
  hydrated: boolean;
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  toggleWishlist: (item: WishlistItem) => void;
  isInWishlist: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishlist: [],
      hydrated: false,

      addToWishlist: (item) =>
        set((state) => {
          if (state.wishlist.find((i) => i.id === item.id)) return state;
          return { wishlist: [...state.wishlist, item] };
        }),

      removeFromWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.filter((item) => item.id !== id),
        })),

      toggleWishlist: (item) => {
        const { wishlist, addToWishlist, removeFromWishlist } = get();
        const exists = wishlist.find((i) => i.id === item.id);
        if (exists) removeFromWishlist(item.id);
        else addToWishlist(item);
      },

      isInWishlist: (id) => !!get().wishlist.find((item) => item.id === id),
    }),
    {
      name: "wishlist-storage",
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true;
      },
    }
  )
);
