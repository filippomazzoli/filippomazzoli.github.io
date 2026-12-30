---
layout: page
title: teaching
permalink: /teaching/
description: Courses I have taught, organized by institution and term.
nav: true
nav_order: 3
display_categories: [UCR (Fall 26), UCR (Winter 26), UCR (Fall 25), UCR (Winter 25), UCR (Fall 24), MPI MiS (Jan 24), UVA (Spring 23), UVA (Fall 22), UVA (Spring 22), UVA (Fall 21), UVA (Spring 21), UVA (Fall 20)]
horizontal: false
---

Course materials for UC Riverside classes are available on [UCR Canvas (eLearn)](https://elearn.ucr.edu/).

<div class="teaching-list">
  {% assign current_institution = '' %}
  {% for category in page.display_categories %}
    {% assign category_parts = category | split: ' (' %}
    {% assign institution = category_parts[0] %}
    {% assign term = category_parts[1] | remove: ')' %}
    {% assign term_parts = term | split: ' ' %}
    {% assign year = term_parts[1] %}
    {% if year.size == 2 %}{% assign year = year | prepend: '20' %}{% endif %}
    {% if institution != current_institution %}
      {% assign current_institution = institution %}
      <h2 class="teaching-institution">
        {% case institution %}
          {% when 'UCR' %}University of California, Riverside
          {% when 'MPI MiS' %}Max Planck Institute for Mathematics in the Sciences
          {% when 'UVA' %}University of Virginia
          {% else %}{{ institution }}
        {% endcase %}
      </h2>
    {% endif %}
    <h3 class="teaching-term">{{ term_parts[0] }} {{ year }}</h3>
    {% assign term_courses = site.courses | where: 'category', category | sort: 'importance' %}
    {% assign has_illustrations = false %}
    {% for course in term_courses %}
      {% if course.img and course.img != empty %}
        {% assign has_illustrations = true %}
      {% endif %}
    {% endfor %}
    <ul class="teaching-courses{% if has_illustrations %} teaching-courses--illustrated{% endif %}">
      {% for course in term_courses %}
      {% if course.img and course.img != empty %}
        {% assign illustrated = true %}
      {% else %}
        {% assign illustrated = false %}
      {% endif %}
      <li{% if illustrated %} class="teaching-course-card"{% endif %}>
        {% if course.redirect %}
          <a href="{{ course.redirect }}" class="teaching-course-link{% if illustrated %} teaching-course-card-link{% endif %}">
        {% else %}
          <a href="{{ course.url | relative_url }}" class="teaching-course-link{% if illustrated %} teaching-course-card-link{% endif %}">
        {% endif %}
          {% if illustrated %}
            <img class="teaching-course-artwork" src="{{ course.img | relative_url }}" alt="" loading="lazy" decoding="async">
            <span class="teaching-course-card-label">
          {% endif %}
          <span class="teaching-course-title">{{ course.title }}</span>
          {% if course.description %}<span class="teaching-course-description">{{ course.description }}</span>{% endif %}
          {% if illustrated %}</span>{% endif %}
        </a>
      </li>
      {% endfor %}
    </ul>
  {% endfor %}
</div>
