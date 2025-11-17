// Carica le note salvate al caricamento della pagina
window.addEventListener('DOMContentLoaded', () => {
  loadNotes();
});

// Salva automaticamente ogni 30 secondi
setInterval(() => {
  autoSaveNotes();
}, 30000);

// Salva le note nel localStorage
function saveNotes() {
  const notes = {
    goals: document.getElementById('goalsNotes').value,
    design: document.getElementById('designNotes').value,
    flow: document.getElementById('flowNotes').value,
    issues: document.getElementById('issuesNotes').value,
    comparison: document.getElementById('comparisonNotes').value,
    free: document.getElementById('freeNotes').value,
    lastSaved: new Date().toISOString()
  };

  localStorage.setItem('coffeeMachine_notes', JSON.stringify(notes));

  // Feedback visivo
  const saveBtn = document.getElementById('saveBtn');
  const originalText = saveBtn.textContent;
  saveBtn.textContent = '✅ Saved!';
  saveBtn.style.background = '#45a049';

  setTimeout(() => {
    saveBtn.textContent = originalText;
    saveBtn.style.background = '#4CAF50';
  }, 2000);
}

// Auto-save silenzioso
function autoSaveNotes() {
  const notes = {
    goals: document.getElementById('goalsNotes').value,
    design: document.getElementById('designNotes').value,
    flow: document.getElementById('flowNotes').value,
    issues: document.getElementById('issuesNotes').value,
    comparison: document.getElementById('comparisonNotes').value,
    free: document.getElementById('freeNotes').value,
    lastSaved: new Date().toISOString()
  };

  localStorage.setItem('coffeeMachine_notes', JSON.stringify(notes));
}

// Carica le note dal localStorage
function loadNotes() {
  const saved = localStorage.getItem('coffeeMachine_notes');

  if (saved) {
    try {
      const notes = JSON.parse(saved);
      document.getElementById('goalsNotes').value = notes.goals || '';
      document.getElementById('designNotes').value = notes.design || '';
      document.getElementById('flowNotes').value = notes.flow || '';
      document.getElementById('issuesNotes').value = notes.issues || '';
      document.getElementById('comparisonNotes').value = notes.comparison || '';
      document.getElementById('freeNotes').value = notes.free || '';
    } catch (e) {
      console.error('Error loading notes:', e);
    }
  }
}

// Cancella tutte le note
function clearNotes() {
  if (confirm('Are you sure you want to clear all notes? This cannot be undone.')) {
    document.getElementById('goalsNotes').value = '';
    document.getElementById('designNotes').value = '';
    document.getElementById('flowNotes').value = '';
    document.getElementById('issuesNotes').value = '';
    document.getElementById('comparisonNotes').value = '';
    document.getElementById('freeNotes').value = '';

    localStorage.removeItem('coffeeMachine_notes');

    // Feedback visivo
    const clearBtn = document.getElementById('clearBtn');
    const originalText = clearBtn.textContent;
    clearBtn.textContent = '✅ Cleared!';

    setTimeout(() => {
      clearBtn.textContent = originalText;
    }, 2000);
  }
}

// Event listeners
document.getElementById('saveBtn').addEventListener('click', saveNotes);
document.getElementById('clearBtn').addEventListener('click', clearNotes);

// Salva quando l'utente lascia la pagina
window.addEventListener('beforeunload', () => {
  autoSaveNotes();
});
