#!/bin/sh
set -e

python manage.py collectstatic --noinput
python manage.py migrate --noinput

if [ "$DJANGO_SEED_DATA" = "true" ]; then
  python manage.py seed_doctors
  python manage.py seed_demo_data
fi

if [ "$DJANGO_CREATE_ADMIN" = "true" ]; then
  python manage.py createadmin
fi

exec gunicorn config.wsgi:application --bind "0.0.0.0:${PORT:-8000}" --workers "${WEB_CONCURRENCY:-2}"
