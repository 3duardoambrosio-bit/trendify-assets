import assert from 'node:assert/strict';
import {authorizeDispatch} from './preflight.mjs';
const cases=[
  [
    "approved exact",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    true
  ],
  [
    "current blocked",
    {
      "state": {
        "schema": 1,
        "dispatch": "BLOCKED",
        "release": null,
        "approvedTemplate": null,
        "checks": {
          "siteParity": false,
          "desktopMobile": false,
          "chatAndTools": false,
          "downloadsContact": false,
          "receiverES": false,
          "receiverEN": false
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "missing recipient EN proof",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": false
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "HTML changed",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "plain text"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "plain fallback changed",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "other",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "wrong template",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "wrong"
    },
    false
  ],
  [
    "missing probe",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "404",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 404,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "wrong language",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "en",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "redirect",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/en/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "stale",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2600001,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "future",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 1999999,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "wrong release",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "other",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "chat missing",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "<a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html\">Test</a><a href=\"https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html\">Test</a>"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": false,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ],
  [
    "no links",
    {
      "state": {
        "schema": 1,
        "dispatch": "APPROVED",
        "release": "test-release",
        "approvedTemplate": "test-template",
        "checks": {
          "siteParity": true,
          "desktopMobile": true,
          "chatAndTools": true,
          "downloadsContact": true,
          "receiverES": true,
          "receiverEN": true
        },
        "reason": "Bilingual release incomplete; public URLs and received email rendering not verified. No prospect emails authorized through the canonical path."
      },
      "expected": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "x"
      },
      "actual": {
        "subject": "Test",
        "body": "Test body",
        "html_body": "x"
      },
      "probes": [
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/area-datos.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        },
        {
          "url": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "finalURL": "https://3duardoambrosio-bit.github.io/trendify-assets/ordenal-r2/capacidades.html",
          "status": 200,
          "language": "es",
          "guide": true,
          "release": "test-release",
          "checkedAt": 2000000
        }
      ],
      "now": 2000000,
      "templateVersion": "test-template"
    },
    false
  ]
];
for(const [name,args,want] of cases) assert.equal(authorizeDispatch(args).allowed,want,name);
console.log(cases.length+' dispatch gate cases passed');
