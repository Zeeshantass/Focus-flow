import { useTasks, useUpdateTask, useClearTasks } from "@/hooks/use-tasks";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CheckCircle2, RotateCcw, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect, useState } from "react";

export function TaskListView() {
  const { data: tasks } = useTasks();
  const { mutate: updateTask } = useUpdateTask();
  const { mutate: clearTasks, isPending: isClearing } = useClearTasks();
  const [celebrated, setCelebrated] = useState(false);

  // Calculate progress
  const totalTasks = tasks?.length || 0;
  const completedTasks = tasks?.filter(t => t.isCompleted).length || 0;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  
  // Find current focus task (lowest rank that is not completed)
  const sortedTasks = [...(tasks || [])].sort((a, b) => a.rank - b.rank);
  const currentFocusTask = sortedTasks.find(t => !t.isCompleted);
  const allCompleted = totalTasks > 0 && completedTasks === totalTasks;

  useEffect(() => {
    if (allCompleted && !celebrated) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0d9488', '#14b8a6', '#5eead4'] // Teal shades
      });
      setCelebrated(true);
    }
  }, [allCompleted, celebrated]);

  const handleToggle = (id: number, currentStatus: boolean) => {
    updateTask({ id, isCompleted: !currentStatus });
    if (currentStatus) setCelebrated(false); // Reset celebration if unchecking
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      {/* Header & Progress */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 text-center"
      >
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 className="text-2xl font-display font-bold text-foreground">Your Session</h2>
          <span className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
            {completedTasks} / {totalTasks} Completed
          </span>
        </div>
        <Progress value={progress} className="h-3 rounded-full bg-secondary" indicatorClassName="bg-primary transition-all duration-1000 ease-out" />
      </motion.div>

      {/* Success Message */}
      <AnimatePresence>
        {allCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-primary/10 border border-primary/20 rounded-2xl p-6 text-center space-y-2"
          >
            <div className="mx-auto w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4 text-primary">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-primary font-display">All tasks completed!</h3>
            <p className="text-muted-foreground">Great focus today. Take a break, you earned it.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Task List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {sortedTasks.map((task) => {
            const isCurrentFocus = currentFocusTask?.id === task.id;
            const isDone = task.isCompleted;

            return (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Card 
                  className={cn(
                    "border transition-all duration-300 group overflow-hidden relative",
                    isCurrentFocus 
                      ? "border-primary/50 shadow-lg shadow-primary/10 bg-background scale-[1.02]" 
                      : "border-border/40 bg-background/50 text-muted-foreground",
                    isDone && "bg-secondary/30 border-transparent opacity-70"
                  )}
                >
                  {isCurrentFocus && (
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary animate-pulse" />
                  )}
                  
                  <div className="p-5 flex items-center gap-4">
                    <div className="relative flex items-center justify-center">
                      <Checkbox 
                        checked={task.isCompleted}
                        onCheckedChange={() => handleToggle(task.id, task.isCompleted)}
                        className={cn(
                          "w-6 h-6 rounded-full border-2 transition-all duration-300",
                          isDone 
                            ? "bg-primary border-primary" 
                            : "border-muted-foreground/30 hover:border-primary/50"
                        )}
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className={cn(
                        "text-lg font-medium truncate transition-all duration-300",
                        isDone ? "line-through text-muted-foreground/60" : "text-foreground",
                        isCurrentFocus && "text-xl font-semibold text-primary"
                      )}>
                        {task.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn(
                          "text-xs px-2 py-0.5 rounded-full font-medium uppercase tracking-wider",
                          task.rank === 1 ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" :
                          task.rank === 2 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" :
                          "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                        )}>
                          {task.rank === 1 ? "Priority" : task.rank === 2 ? "Medium" : "Light"}
                        </span>
                        {isCurrentFocus && (
                          <span className="text-xs text-primary font-medium animate-pulse flex items-center gap-1">
                            • Current Focus
                          </span>
                        )}
                      </div>
                    </div>

                    {isDone && (
                      <CheckCircle2 className="w-5 h-5 text-primary opacity-50" />
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Action Footer */}
      <div className="flex justify-center pt-8">
        <Button 
          variant="outline" 
          size="lg"
          onClick={() => clearTasks()}
          disabled={isClearing}
          className="rounded-xl border-border/60 hover:bg-destructive/5 hover:text-destructive hover:border-destructive/20 transition-all duration-300"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          {allCompleted ? "Start New Session" : "Clear & Reset"}
        </Button>
      </div>
    </div>
  );
}
