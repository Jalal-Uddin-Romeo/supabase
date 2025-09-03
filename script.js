import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// 🔑 Replace these with your own Supabase details
const SUPABASE_URL = "https://iirzbmnfdmykiyhizqrh.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlpcnpibW5mZG15a2l5aGl6cXJoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MzU4MTUsImV4cCI6MjA3MjUxMTgxNX0.9ucV9g9mMZhKYFTqbZZ2lrUbf3KO8AsWmudTusmMJIA";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Register new user
async function register() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const status = document.getElementById("status");

  if (username.length < 3 || password.length < 3) {
    status.textContent = "❌ Username and password must be at least 3 chars.";
    return;
  }

  try {
    const { error } = await supabase.from("users").insert({ username, password });
    if (error) {
      status.textContent = "❌ Error: " + error.message;
    } else {
      status.textContent = "✅ User registered!";
    }
  } catch (e) {
    status.textContent = "❌ Exception: " + e.message;
  }
}

// Login user
async function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;
  const status = document.getElementById("loginStatus");

  try {
    const { data, error } = await supabase
      .from("users")
      .select("password")
      .eq("username", username)
      .single();

    if (error || !data) {
      status.textContent = "❌ Invalid username or password.";
      return;
    }

    if (data.password === password) {
      status.textContent = "✅ Login successful!";
    } else {
      status.textContent = "❌ Invalid username or password.";
    }
  } catch (e) {
    status.textContent = "❌ Exception: " + e.message;
  }
}

window.register = register;
window.login = login;
