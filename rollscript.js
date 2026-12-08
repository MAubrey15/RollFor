<script>
  
    function pickRandom(list) {

     const range = 2 ** 32;
      const limit = Math.floor(range / list.length) * list.length;
      const buffer = new Uint32Array(1);
      let value;
      do {
        crypto.getRandomValues(buffer);
        value = buffer[0];
      } while (value >= limit);

      return list[value % list.length];
    }


    function collectEntries(tbody) {
      const entries = [];
      for (const tr of tbody.rows) {
        const rowCells = Array.from(tr.cells);
        if (rowCells.length === 0) continue;
        if (rowCells.every((cell) => cell.tagName === "TH")) continue;

        const cells = rowCells.filter((cell) => cell.tagName === "TD");
        for (let i = 0; i < cells.length; i += 2) {
          const nameCell = cells[i];
          const symbolCell = cells[i + 1] || null;
          const name = (nameCell.textContent || "").trim();
          const symbol = symbolCell ? (symbolCell.textContent || "").trim() : "";
          if (name === "" && symbol === "") continue;

          entries.push({
            name: name,
            symbol: symbol,
            cells: symbolCell ? [nameCell, symbolCell] : [nameCell],
          });
        }
      }
      return entries;
    }


    (function init() {
      const tbody = document.getElementById("mwPg");
      const result = document.getElementById("result");
      const countLabel = document.getElementById("count");
      const pickButton = document.getElementById("pick");

      const entries = collectEntries(tbody);
      let lastCells = [];

      countLabel.textContent =
        entries.length === 1 ? "1 entry" : entries.length + " entries";
      pickButton.disabled = entries.length === 0;

      function clearHighlight() {
        for (const cell of lastCells) cell.classList.remove("is-picked");
        lastCells = [];
      }

      function showEntry(entry) {
        result.classList.remove("is-empty");
        result.replaceChildren();

        const name = document.createElement("span");
        name.className = "result-name";
        name.textContent = entry.name || "Unnamed";

     

        result.append(name);

      
      }

      function pick() {
        try {
          showEntry(pickRandom(entries));
        } catch (error) {
          result.classList.add("is-empty");
          result.replaceChildren();
          const message = document.createElement("span");
          message.className = "result-name";
          message.textContent = error.message;
          result.append(message);
        }
      }

      pickButton.addEventListener("click", pick);
    })();
  </script>
