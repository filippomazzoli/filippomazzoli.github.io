---
layout: page
title: teaching
permalink: /teaching/
description: Here is a list of the courses that I taught in the past.
nav: true
nav_order: 2
display_categories: [UCR (Fall 26), UCR (Winter 26), UCR (Fall 25), UCR (Winter 25), UCR (Fall 24), MPI MiS (Jan 24), UVA (Spring 23), UVA (Fall 22), UVA (Spring 22), UVA (Fall 21), UVA (Spring 21), UVA (Fall 20)]
horizontal: false
---

<!-- pages/projects.md -->
<div class="projects">
{%- if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {%- for category in page.display_categories %}
  <h2 class="category">{{ category }}</h2>
  {%- assign categorized_projects = site.courses | where: "category", category -%}
  {%- assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal -%}
  <div class="container">
    <div class="row row-cols-2">
    {%- for project in sorted_projects -%}
      {% include projects_horizontal.html heading_tag="h3" %}
    {%- endfor %}
    </div>
  </div>
  {%- else -%}
  <div class="grid">
    {%- for project in sorted_projects -%}
      {% include projects.html heading_tag="h3" %}
    {%- endfor %}
  </div>
  {%- endif -%}
  {% endfor %}

{%- else -%}
<!-- Display projects without categories -->
  {%- assign sorted_projects = site.courses | sort: "importance" -%}
  <!-- Generate cards for each project -->
  {% if page.horizontal -%}
  <div class="container">
    <div class="row row-cols-2">
    {%- for project in sorted_projects -%}
      {% include projects_horizontal.html heading_tag="h2" %}
    {%- endfor %}
    </div>
  </div>
  {%- else -%}
  <div class="grid">
    {%- for project in sorted_projects -%}
      {% include projects.html heading_tag="h2" %}
    {%- endfor %}
  </div>
  {%- endif -%}
{%- endif -%}
</div>
