export function CoachCard() {
  return (
    <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl shadow-md text-center">
      <img
        src="/coach-avatar.png"
        alt="Coach"
        className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-blue-500"
      />
      <h4 className="text-lg font-bold">Alex Fitness</h4>
      <p className="text-sm text-zinc-500">Certified Trainer</p>
    </div>
  );
}