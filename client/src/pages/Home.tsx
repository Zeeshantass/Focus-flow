import { useTasks } from "@/hooks/use-tasks";
import { TaskInputForm } from "@/components/TaskInputForm";
import { TaskListView } from "@/components/TaskListView";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { data: tasks, isLoading } = useTasks();

  const hasTasks = tasks && tasks.length > 0;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-background to-secondary/30 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Brand Header */}
      <header className="mb-12 text-center space-y-2">
        <h1 className="text-4xl font-display font-bold tracking-tight text-foreground bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
          FocusFlow
        </h1>
        <p className="text-muted-foreground font-medium">Do less, better.</p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-muted-foreground">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
            <p>Loading your session...</p>
          </div>
        ) : hasTasks ? (
          <TaskListView />
        ) : (
          <TaskInputForm />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-sm text-muted-foreground/60">
        <p>© {new Date().getFullYear()} FocusFlow. Designed for deep work.</p>
      </footer>
    </div>
  );
}
