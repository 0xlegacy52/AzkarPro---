import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const getTodayKey = () => new Date().toISOString().split('T')[0];

const useStore = create(
  persist(
    (set, get) => ({
      dailyProgress: {},
      tasbihCount: 0,
      tasbihTarget: 33,
      tasbihCustomTarget: '',
      tasbihDhikr: 'سبحان الله',
      tasbihCustom: '',
      tasbihHistory: {},
      favorites: [],
      customAzkar: [],
      fontSize: 'medium',
      darkMode: false,
      streakData: {},

      incrementZikr: (category, zikrId) => {
        const today = getTodayKey();
        const dayKey = `${today}__${category}_${zikrId}`;
        const current = get().dailyProgress[dayKey] || 0;
        set((state) => ({
          dailyProgress: { ...state.dailyProgress, [dayKey]: current + 1 }
        }));
      },

      getZikrProgress: (category, zikrId) => {
        const today = getTodayKey();
        const dayKey = `${today}__${category}_${zikrId}`;
        return get().dailyProgress[dayKey] || 0;
      },

      resetCategoryProgress: (category) => {
        const today = getTodayKey();
        set((state) => {
          const newProgress = { ...state.dailyProgress };
          Object.keys(newProgress).forEach(key => {
            if (key.startsWith(`${today}__${category}_`)) {
              delete newProgress[key];
            }
          });
          return { dailyProgress: newProgress };
        });
      },

      markDayComplete: (category) => {
        const today = getTodayKey();
        set((state) => {
          const key = `${category}_${today}`;
          if (state.streakData[key]) return {};
          const newStreakData = { ...state.streakData, [key]: true };
          return { streakData: newStreakData };
        });
      },

      isDayComplete: (category) => {
        const today = getTodayKey();
        const key = `${category}_${today}`;
        return !!get().streakData[key];
      },

      getStreak: (category) => {
        const streakData = get().streakData;
        let streak = 0;
        const today = new Date();
        for (let i = 0; i < 365; i++) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const key = `${category}_${date.toISOString().split('T')[0]}`;
          if (streakData[key]) {
            streak++;
          } else if (i > 0) {
            break;
          }
        }
        return streak;
      },

      getHeatmapData: () => {
        const streakData = get().streakData;
        const days = [];
        const today = new Date();
        for (let i = 89; i >= 0; i--) {
          const date = new Date(today);
          date.setDate(date.getDate() - i);
          const dateStr = date.toISOString().split('T')[0];
          let count = 0;
          Object.keys(streakData).forEach(key => {
            if (key.endsWith(dateStr) && streakData[key]) count++;
          });
          days.push({ date: dateStr, count });
        }
        return days;
      },

      incrementTasbih: () => {
        const today = getTodayKey();
        set((state) => {
          const newCount = state.tasbihCount + 1;
          const todayTotal = (state.tasbihHistory[today] || 0) + 1;
          return {
            tasbihCount: newCount,
            tasbihHistory: { ...state.tasbihHistory, [today]: todayTotal }
          };
        });
      },

      resetTasbih: () => set({ tasbihCount: 0 }),

      setTasbihTarget: (target) => set({ tasbihTarget: target }),

      setTasbihCustomTarget: (val) => set({ tasbihCustomTarget: val }),

      setTasbihDhikr: (dhikr) => set({ tasbihDhikr: dhikr }),

      setTasbihCustom: (text) => set({ tasbihCustom: text }),

      getTodayTasbih: () => {
        const today = getTodayKey();
        return get().tasbihHistory[today] || 0;
      },

      getTotalTasbih: () => {
        const history = get().tasbihHistory;
        return Object.values(history).reduce((sum, val) => sum + val, 0);
      },

      toggleFavorite: (id) => {
        set((state) => {
          const favorites = state.favorites.includes(id)
            ? state.favorites.filter(f => f !== id)
            : [...state.favorites, id];
          return { favorites };
        });
      },

      isFavorite: (id) => get().favorites.includes(id),

      addCustomZikr: (zikr) => {
        set((state) => ({
          customAzkar: [...state.customAzkar, { ...zikr, id: Date.now() }]
        }));
      },

      removeCustomZikr: (id) => {
        set((state) => ({
          customAzkar: state.customAzkar.filter(z => z.id !== id)
        }));
      },

      setFontSize: (size) => set({ fontSize: size }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
    }),
    {
      name: 'azkar-pro-storage',
    }
  )
);

export default useStore;
