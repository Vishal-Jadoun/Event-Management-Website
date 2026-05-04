// form templates for each event type
var formTemplates = {
  gaming: {
    title: "Gaming Tournament — Cyber Strike v3.0",
    fields: [
      { type: "text",   placeholder: "Full Name",       id: "name"   },
      { type: "email",  placeholder: "Email Address",   id: "email"  },
      { type: "number", placeholder: "Roll Number",     id: "roll"   },
      { type: "text",   placeholder: "Phone Number",    id: "phone"  },
      { type: "select", label: "Choose Game", id: "game",
        options: ["Valorant (5v5)", "BGMI (Squad)", "CS2 (1v1)", "Tekken 8 (1v1)"] },
      { type: "text",   placeholder: "Team Name (if applicable)", id: "team" }
    ],
    btn: "Register for Gaming"
  },

  dance: {
    title: "Dance Tournament — Beat the Street",
    fields: [
      { type: "text",   placeholder: "Full Name",       id: "name"   },
      { type: "email",  placeholder: "Email Address",   id: "email"  },
      { type: "number", placeholder: "Roll Number",     id: "roll"   },
      { type: "text",   placeholder: "Phone Number",    id: "phone"  },
      { type: "select", label: "Participation Type", id: "ptype",
        options: ["Solo", "Duet", "Group (3-10)", "Group (11-20)"] },
      { type: "select", label: "Dance Genre", id: "genre",
        options: ["Hip-Hop", "Bollywood Fusion", "Contemporary", "Freestyle", "Classical", "Mix"] },
      { type: "text",   placeholder: "Team Name (if group)", id: "team" }
    ],
    btn: "Register for Dance"
  },

  hackathon: {
    title: "Hackathon — CodeQuest 2026",
    fields: [
      { type: "text",   placeholder: "Full Name (Team Leader)", id: "name"   },
      { type: "email",  placeholder: "Email Address",           id: "email"  },
      { type: "number", placeholder: "Roll Number",             id: "roll"   },
      { type: "text",   placeholder: "Phone Number",            id: "phone"  },
      { type: "text",   placeholder: "Team Name",               id: "team"   },
      { type: "number", placeholder: "Team Size (2-4)",         id: "size"   },
      { type: "select", label: "Primary Track", id: "track",
        options: ["Web Development", "AI / ML", "IoT / Hardware", "Mobile App", "Open Innovation"] }
    ],
    btn: "Register for Hackathon"
  },

  cypher: {
    title: "Cypher / Open Mic — Cypher Slam",
    fields: [
      { type: "text",   placeholder: "Full Name",       id: "name"   },
      { type: "email",  placeholder: "Email Address",   id: "email"  },
      { type: "number", placeholder: "Roll Number",     id: "roll"   },
      { type: "text",   placeholder: "Stage / Pen Name",id: "pname"  },
      { type: "select", label: "Performance Language", id: "lang",
        options: ["English", "Hindi", "Punjabi", "Mix / Multilingual"] },
      { type: "select", label: "Performance Type", id: "ptype",
        options: ["Spoken Word / Poetry", "Rap Battle", "Open Mic (Any)", "Stand-up"] }
    ],
    btn: "Register for Cypher"
  },

  speaker: {
    title: "Become a Speaker — TEDx Chitkara",
    fields: [
      { type: "text",   placeholder: "Full Name",             id: "name"    },
      { type: "email",  placeholder: "Email Address",         id: "email"   },
      { type: "number", placeholder: "Roll Number",           id: "roll"    },
      { type: "text",   placeholder: "Phone Number",          id: "phone"   },
      { type: "text",   placeholder: "Talk Title (approx.)",  id: "title"   },
      { type: "select", label: "Talk Topic Area", id: "topic",
        options: ["Technology / AI", "Mental Health", "Entrepreneurship", "Art & Creativity", "Social Impact", "Education", "Other"] },
      { type: "textarea", placeholder: "Briefly describe your talk idea (2-3 lines)...", id: "desc" }
    ],
    btn: "Apply as Speaker"
  },

  stall: {
    title: "Stall Booking — College Fest",
    fields: [
      { type: "text",   placeholder: "Contact Person Name",   id: "name"  },
      { type: "email",  placeholder: "Email Address",         id: "email" },
      { type: "text",   placeholder: "Phone Number",          id: "phone" },
      { type: "text",   placeholder: "Club / Organisation",   id: "club"  },
      { type: "select", label: "Stall Type", id: "stype",
        options: ["Food Stall", "Art / Craft", "Product Display", "Service / Info Booth", "Game Stall", "Other"] },
      { type: "number", placeholder: "Number of stalls needed", id: "num" }
    ],
    btn: "Book Stall"
  },

  volunteer: {
    title: "Volunteer Registration",
    fields: [
      { type: "text",   placeholder: "Full Name",      id: "name"   },
      { type: "email",  placeholder: "Email Address",  id: "email"  },
      { type: "number", placeholder: "Roll Number",    id: "roll"   },
      { type: "text",   placeholder: "Phone Number",   id: "phone"  },
      { type: "select", label: "Preferred Role", id: "role",
        options: ["Event Coordination", "Stage Management", "Registration Desk", "Social Media / Photography", "Security & Crowd Control", "Technical Support"] },
      { type: "select", label: "Available Days", id: "avail",
        options: ["Day 1 Only", "Day 2 Only", "Both Days", "Full Event Week"] }
    ],
    btn: "Sign Up as Volunteer"
  }
};


// show form when dropdown changes
function showForm() {
  var val = document.getElementById('event-select').value;
  var area = document.getElementById('form-area');
  var successMsg = document.getElementById('success-msg');

  successMsg.style.display = 'none';

  if (!val || !formTemplates[val]) {
    area.innerHTML = '';
    return;
  }

  var f = formTemplates[val];
  var fieldsHTML = '';

  f.fields.forEach(function(field) {
    if (field.type === 'select') {
      var opts = '<option value="" disabled selected>' + field.label + '</option>';
      field.options.forEach(function(o) {
        opts += '<option>' + o + '</option>';
      });
      fieldsHTML += '<select id="' + field.id + '">' + opts + '</select>';
    } else if (field.type === 'textarea') {
      fieldsHTML += '<textarea id="' + field.id + '" placeholder="' + field.placeholder + '" rows="3" style="padding:10px;border:1px solid #ddd;border-radius:10px;font-size:14px;width:100%;"></textarea>';
    } else {
      fieldsHTML += '<input type="' + field.type + '" id="' + field.id + '" placeholder="' + field.placeholder + '">';
    }
  });

  area.innerHTML =
    '<div class="form-display">' +
      '<fieldset>' +
        '<legend>' + f.title + '</legend>' +
        fieldsHTML +
        '<button onclick="submitForm(\'' + val + '\')">' + f.btn + '</button>' +
      '</fieldset>' +
    '</div>';
}


// simple submit handler
function submitForm(type) {
  var f = formTemplates[type];

  // basic validation — check first 3 fields have values
  var allFilled = true;
  f.fields.slice(0, 3).forEach(function(field) {
    var el = document.getElementById(field.id);
    if (el && !el.value.trim()) {
      allFilled = false;
    }
  });

  if (!allFilled) {
    alert('Please fill in all required fields before submitting.');
    return;
  }

  // hide form, show success
  document.getElementById('form-area').style.display = 'none';
  document.getElementById('event-select').style.display = 'none';
  document.querySelector('.form-selector').style.display = 'none';
  document.getElementById('success-msg').style.display = 'block';
}


// reset after success
function resetForm() {
  document.getElementById('form-area').innerHTML = '';
  document.getElementById('form-area').style.display = 'block';
  document.getElementById('event-select').value = '';
  document.getElementById('event-select').style.display = 'block';
  document.querySelector('.form-selector').style.display = 'flex';
  document.getElementById('success-msg').style.display = 'none';
}
