import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDeleteUserAccountMutation } from "@/lib/api";
import toast from "react-hot-toast";
import { useClerk } from "@clerk/clerk-react";
import { AlertTriangle, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function SettingsTab() {
  const [deleteUserAccount, { isLoading }] = useDeleteUserAccountMutation();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { signOut } = useClerk();

  const handleDelete = async () => {
    setIsDialogOpen(false);
    
    toast.promise(
      deleteUserAccount().unwrap(),
      {
        loading: "Deleting your account...",
        success: "✅ Account deleted successfully",
        error: "❌ Failed to delete account. Please try again.",
      }
    );

    // After deletion, sign out
    signOut();
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
          <CardDescription>Irreversible account actions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
            <p className="text-sm font-medium mb-2">Delete Account</p>
            <p className="text-xs text-muted-foreground mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setIsDialogOpen(true)}
              disabled={isLoading}
              className="gap-2"
            >
              <Trash2 className="w-4 h-4" />
              {isLoading ? "Deleting..." : "Delete My Account"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent className="sm:max-w-[425px]">
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
            >
              <AlertDialogHeader>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10"
                >
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </motion.div>
                <AlertDialogTitle className="text-center">
                  Delete Account
                </AlertDialogTitle>
                <AlertDialogDescription className="text-center">
                  Are you absolutely sure? This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="sm:justify-center gap-2 mt-6">
                <AlertDialogCancel className="mt-0">Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={handleDelete}
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="mr-2 h-4 w-4 border-2 border-current border-t-transparent rounded-full"
                      />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4 mr-2" />
                      Yes, Delete My Account
                    </>
                  )}
                </AlertDialogAction>
              </AlertDialogFooter>
            </motion.div>
          </AnimatePresence>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}