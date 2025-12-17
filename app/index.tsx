import { db } from "@/lib/db";
import { View, Text, Pressable, StyleSheet } from "react-native";

function App() {
  const { isLoading, error, user } = db.useAuth();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading auth state...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error.message}</Text>
      </View>
    );
  }

  if (user) {
    return <AuthenticatedView user={user} />;
  }

  return <UnauthenticatedView />;
}

function UnauthenticatedView() {
  const handleSignInAsGuest = () => {
    db.auth.signInAsGuest();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Guest Auth Test</Text>
        <Text style={styles.description}>
          Test if guest authentication persists across app sessions.
        </Text>
        <Text style={styles.instructions}>
          1. Tap "Sign in as Guest" below{"\n"}
          2. Note your User ID{"\n"}
          3. Close the app completely{"\n"}
          4. Reopen the app{"\n"}
          5. Check if the same User ID appears
        </Text>
        <Pressable style={styles.button} onPress={handleSignInAsGuest}>
          <Text style={styles.buttonText}>Sign in as Guest</Text>
        </Pressable>
      </View>
    </View>
  );
}

function AuthenticatedView({ user }: { user: { id: string; email?: string | null } }) {
  const isGuest = !user.email;

  const handleSignOut = () => {
    db.auth.signOut();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Authenticated!</Text>

        <View style={styles.infoSection}>
          <Text style={styles.label}>User ID:</Text>
          <Text style={styles.value} selectable>
            {user.id}
          </Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{user.email || "None (Guest)"}</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Is Guest:</Text>
          <Text style={[styles.value, isGuest ? styles.guestBadge : styles.userBadge]}>
            {isGuest ? "Yes" : "No"}
          </Text>
        </View>

        <Text style={styles.persistenceNote}>
          Close and reopen the app to test if this user ID persists.
        </Text>

        <Pressable style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutButtonText}>Sign Out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
    color: "#333",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 16,
    color: "#666",
  },
  instructions: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 24,
    color: "#555",
    backgroundColor: "#f9f9f9",
    padding: 16,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "#6366f1",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingText: {
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    fontSize: 16,
    color: "#ef4444",
  },
  infoSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: "#333",
    fontFamily: "monospace",
  },
  guestBadge: {
    color: "#f59e0b",
    fontWeight: "600",
  },
  userBadge: {
    color: "#10b981",
    fontWeight: "600",
  },
  persistenceNote: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginTop: 16,
    marginBottom: 24,
    fontStyle: "italic",
  },
  signOutButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  signOutButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default App;
