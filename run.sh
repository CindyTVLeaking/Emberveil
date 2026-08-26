#!/bin/bash
cd "$(dirname "$0")"

echo "========================================"
echo "  EMBERVEIL - Action RPG"
echo "  Version 2.7.0"
echo "========================================"
echo ""

# Check if index.html exists
if [ ! -f "index.html" ]; then
    echo "ERROR: index.html not found!"
    echo "Please ensure you are in the game directory."
    exit 1
fi

echo "Starting Emberveil..."
echo ""
echo "Opening game in your default browser."
echo Press Ctrl+C to stop.
echo ""

# Open in browser based on OS
case "$(uname -s)" in
    Darwin)
        open "index.html"
        ;;
    Linux)
        xdg-open "index.html" || sensible-browser "index.html" || echo "Please open index.html manually"
        ;;
    *)
        echo "Unknown OS. Please open index.html manually."
        ;;
esac

echo ""
echo "Game should be running in your browser."
echo "To play with multiplayer, run: node server/serve.js"
echo ""
