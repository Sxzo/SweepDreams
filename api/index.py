"""Vercel serverless entrypoint.

Vercel's @vercel/python runtime imports the WSGI callable named ``app`` from
this module and serves it. All real logic lives in the ``backend`` package.
"""

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.app import app as app  # noqa: E402,F401  (re-exported WSGI entrypoint)
