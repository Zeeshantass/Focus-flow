import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateTaskBatch } from "@/hooks/use-tasks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Clock, Coffee, ListTodo } from "lucide-react";
import { motion } from "framer-motion";

const formSchema = z.object({
  task1: z.string().min(1, "Task description is required"),
  task2: z.string().min(1, "Task description is required"),
  task3: z.string().min(1, "Task description is required"),
});

export function TaskInputForm() {
  const { mutate, isPending } = useCreateTaskBatch();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      task1: "",
      task2: "",
      task3: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutate([
      { description: values.task1, rank: 1 },
      { description: values.task2, rank: 2 },
      { description: values.task3, rank: 3 },
    ]);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-xl mx-auto"
    >
      <Card className="glass-card overflow-hidden border-0 shadow-2xl shadow-primary/5">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-primary" />
        <CardHeader className="text-center pb-8 pt-8">
          <CardTitle className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Focus Session
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground mt-2">
            Prioritize your day by listing your tasks from heaviest to lightest.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <motion.div 
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <FormField
                  control={form.control}
                  name="task1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-base font-medium text-primary">
                        <Clock className="w-4 h-4" />
                        Most time consuming task
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g. Write project documentation" 
                          className="h-12 text-lg bg-background/50 border-border/60 focus:ring-primary/20 transition-all"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="task2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-base font-medium text-foreground/80">
                        <ListTodo className="w-4 h-4" />
                        Second most time consuming
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g. Reply to client emails" 
                          className="h-12 text-lg bg-background/50 border-border/60 focus:ring-primary/20 transition-all"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="task3"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2 text-base font-medium text-muted-foreground">
                        <Coffee className="w-4 h-4" />
                        Least time consuming
                      </FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g. Organize desktop files" 
                          className="h-12 text-lg bg-background/50 border-border/60 focus:ring-primary/20 transition-all"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </motion.div>

              <Button 
                type="submit" 
                className="w-full h-14 text-lg font-semibold rounded-xl bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group"
                disabled={isPending}
              >
                {isPending ? "Starting..." : (
                  <span className="flex items-center gap-2">
                    Start Focus Session <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  );
}
