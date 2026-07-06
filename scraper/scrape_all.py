import subprocess
import sys

print("=" * 60)
print("Messi vs Ronaldo - Data Scraper")
print("=" * 60)

scripts = [
    ("scrape_fbref.py", "FBref career stats"),
]

success = True
for script, desc in scripts:
    print(f"\n{'=' * 40}")
    print(f"Running: {desc}")
    print(f"{'=' * 40}")
    try:
        subprocess.run([sys.executable, script], check=True)
        print(f"✓ {desc} completed")
    except subprocess.CalledProcessError as e:
        print(f"✗ {desc} failed: {e}")
        success = False

if success:
    print("\n✓ All scrapers completed successfully!")
else:
    print("\n⚠ Some scrapers failed. Check errors above.")
