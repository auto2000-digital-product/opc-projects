(function () {
  'use strict';

  // Jalankan setelah DOM siap
  function init() {
    var form = document.querySelector('[data-testid=contact-form]');
    if (!form) return; // Aman bila form tidak ada di halaman

    var submitBtn = document.querySelector('[data-testid=submit-contact]');
    var success = document.querySelector('[data-testid=form-success]');
    var generalErr = document.querySelector('[data-testid=error-message]');
    var btnLabel = submitBtn ? submitBtn.textContent : '';

    // Mapping field -> input dan elemen pesan error
    var fields = {
      name: {
        input: document.querySelector('[data-testid=input-name]'),
        err: document.querySelector('[data-testid=error-name]')
      },
      email: {
        input: document.querySelector('[data-testid=input-email]'),
        err: document.querySelector('[data-testid=error-email]')
      },
      phone: {
        input: document.querySelector('[data-testid=input-phone]'),
        err: null // phone tidak punya elemen error khusus di kontrak
      },
      message: {
        input: document.querySelector('[data-testid=input-message]'),
        err: document.querySelector('[data-testid=error-message]')
      }
    };

    // Tampilkan/sembunyikan error untuk satu field
    function setError(key, msg) {
      var f = fields[key];
      if (!f) return;
      if (f.input) f.input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (f.err) {
        f.err.textContent = msg || '';
        f.err.hidden = !msg;
      } else if (msg && generalErr) {
        // Fallback: field tanpa elemen error ditampilkan di pesan umum
        generalErr.textContent = msg;
        generalErr.hidden = false;
      }
    }

    function clearAll() {
      Object.keys(fields).forEach(function (k) { setError(k, ''); });
    }

    // Aturan validasi
    function validate(v) {
      var errors = {};
      var letters = (v.name.match(/\p{L}/gu) || []).length;
      if (letters < 2) errors.name = 'Nama wajib diisi minimal 2 huruf.';
      if (!v.email) errors.email = 'Email wajib diisi.';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) errors.email = 'Format email tidak valid.';
      if (v.message.length < 10) errors.message = 'Pesan wajib diisi minimal 10 karakter.';
      if (v.phone && !/^\+?\d{8,15}$/.test(v.phone)) {
        errors.phone = 'Telepon hanya boleh angka dan +, 8-15 digit.';
      }
      return errors;
    }

    function setLoading(on) {
      if (!submitBtn) return;
      submitBtn.disabled = on;
      submitBtn.textContent = on ? 'Mengirim…' : btnLabel;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault(); // Cegah reload
      if (success) success.hidden = true;

      var values = {
        name: (fields.name.input ? fields.name.input.value : '').trim(),
        email: (fields.email.input ? fields.email.input.value : '').trim(),
        phone: (fields.phone.input ? fields.phone.input.value : '').trim(),
        message: (fields.message.input ? fields.message.input.value : '').trim()
      };

      clearAll();
      var errors = validate(values);
      Object.keys(errors).forEach(function (k) { setError(k, errors[k]); });
      if (Object.keys(errors).length > 0) return; // Validasi gagal, stop

      setLoading(true);
      fetch('/api/contact-messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (body) {
            return { status: res.status, body: body };
          });
        })
        .then(function (r) {
          if (r.status === 201) {
            if (success) success.hidden = false;
            form.reset();
            clearAll();
          } else if (r.status === 422) {
            var fe = (r.body && r.body.fields) || {};
            Object.keys(fe).forEach(function (k) { setError(k, String(fe[k])); });
          } else {
            throw new Error('Status ' + r.status);
          }
        })
        .catch(function () {
          // Error jaringan atau status tak terduga
          if (generalErr) {
            generalErr.textContent = 'Terjadi kesalahan. Silakan coba lagi beberapa saat.';
            generalErr.hidden = false;
          }
        })
        .then(function () {
          setLoading(false);
        });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();