/* Validasi form kontak + integrasi API (vanilla JS, tanpa library) */
(function () {
  'use strict';

  var API_URL = '/api/contact-messages';
  var SEL = {
    form: '[data-testid=contact-form]',
    submit: '[data-testid=submit-contact]',
    success: '[data-testid=form-success]',
    input: {
      name: '[data-testid=input-name]',
      email: '[data-testid=input-email]',
      phone: '[data-testid=input-phone]',
      message: '[data-testid=input-message]'
    }
  };

  // Aturan validasi per field; string kosong berarti valid
  var RULES = {
    name: function (v) {
      var letters = (v.match(/\p{L}/gu) || []).length;
      return letters >= 2 ? '' : 'Nama wajib diisi minimal 2 huruf.';
    },
    email: function (v) {
      if (!v) return 'Email wajib diisi.';
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Format email tidak valid.';
    },
    phone: function (v) {
      if (!v) return ''; // opsional
      return /^\+?\d{8,15}$/.test(v) ? '' : 'Telepon hanya boleh angka (boleh diawali +), 8-15 digit.';
    },
    message: function (v) {
      return v.length >= 10 ? '' : 'Pesan wajib diisi minimal 10 karakter.';
    }
  };

  function $(sel) {
    return document.querySelector(sel);
  }

  function setHidden(el, hidden) {
    if (!el) return;
    if (hidden) el.setAttribute('hidden', '');
    else el.removeAttribute('hidden');
  }

  // Tampilkan/sembunyikan error satu field (error-name | error-email | error-message)
  function showField(key, msg, input) {
    var el = $('[data-testid=error-' + key + ']');
    if (el) {
      el.textContent = msg || '';
      setHidden(el, !msg);
    }
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }

  // errs = { name, email, phone, message } berisi string pesan atau kosong
  function showErrors(errs, inputs) {
    showField('name', errs.name, inputs.name);
    showField('email', errs.email, inputs.email);
    // Telepon tidak punya elemen error sendiri: pesannya digabung ke error-message
    var msg = [errs.message, errs.phone].filter(Boolean).join(' ');
    showField('message', msg, inputs.message);
    if (inputs.phone) inputs.phone.setAttribute('aria-invalid', errs.phone ? 'true' : 'false');
  }

  function init() {
    var form = $(SEL.form);
    if (!form) return; // halaman tanpa form kontak: jangan error

    var submitBtn = $(SEL.submit);
    var successEl = $(SEL.success);
    var inputs = {
      name: $(SEL.input.name),
      email: $(SEL.input.email),
      phone: $(SEL.input.phone),
      message: $(SEL.input.message)
    };
    var originalLabel = submitBtn ? submitBtn.textContent : '';
    var busy = false;

    function readValues() {
      var out = {};
      Object.keys(inputs).forEach(function (k) {
        out[k] = inputs[k] ? inputs[k].value.trim() : '';
      });
      return out;
    }

    function setLoading(on) {
      if (!submitBtn) return;
      submitBtn.disabled = on;
      submitBtn.textContent = on ? 'Mengirim…' : originalLabel;
    }

    // Terapkan hasil dari status 422 (body.fields) ke error per field
    function applyServerErrors(fields) {
      var f = fields || {};
      var errs = { name: f.name, email: f.email, phone: f.phone, message: f.message };
      if (!Object.keys(f).length) {
        errs.message = 'Data belum valid, periksa kembali isian Anda.';
      }
      showErrors(errs, inputs);
    }

    async function onSubmit(e) {
      e.preventDefault();
      if (busy) return;
      setHidden(successEl, true); // form-success selalu hidden saat validasi/proses

      var data = readValues();
      var errs = {};
      Object.keys(RULES).forEach(function (k) {
        errs[k] = RULES[k](data[k]);
      });
      showErrors(errs, inputs);

      var hasError = Object.keys(errs).some(function (k) { return errs[k]; });
      if (hasError) return;

      busy = true;
      setLoading(true);
      try {
        var res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone,
            message: data.message
          })
        });

        if (res.status === 201) {
          setHidden(successEl, false);
          form.reset();
          showErrors({}, inputs);
        } else if (res.status === 422) {
          var body = await res.json().catch(function () { return {}; });
          applyServerErrors(body && body.fields);
        } else {
          showField('message', 'Terjadi kesalahan di server. Silakan coba lagi.', inputs.message);
        }
      } catch (err) {
        // Error jaringan
        showField('message', 'Tidak dapat terhubung ke server. Periksa koneksi Anda lalu coba lagi.', inputs.message);
      } finally {
        busy = false;
        setLoading(false);
      }
    }

    form.addEventListener('submit', onSubmit);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();