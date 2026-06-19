{% extends "_includes/base.njk" %}

{% block sidebar %}

## Unifying radiative transfer models in computer graphics and remote sensing, Part I: A survey

Journal of Quantitative Spectroscopy and Radiative Transfer, February 2024

Authors: Katherine Salesin, <a href="https://science.gsfc.nasa.gov/sed/bio/kirk.d.knobelspiesse" target="_blank">Kirk D. Knobelspiesse</a>, <a href="https://www.giss.nasa.gov/staff/jchowdhary.html" target="_blank">Jacek Chowdhary</a>, <a href="https://aoog.umbc.edu/people/professor-zhai/" target="_blank">Peng-Wang Zhai</a>, and <a href="https://cs.dartmouth.edu/~wjarosz/" target="_blank">Wojciech Jarosz</a>

<ul class="link-list">
    <li><a href="/files/unifying-part1-2024/salesin24unifying1.pdf" target="_blank">Paper (PDF)</a></li>
    <li><a href="https://doi.org/10/mbhx" target="_blank">Paper (DOI)</a></li>
    <li><a href="https://github.com/ksalesin/mitsuba3-nasa" target="_blank">Code</a></li>
</ul>

The constellation of Earth-observing satellites continuously collects measurements of scattered radiance, which must be transformed into geophysical parameters in order to answer fundamental scientific questions about the Earth. 

Retrieval of these parameters requires highly flexible, accurate, and fast forward and inverse radiative transfer models. 

Existing forward models used by the remote sensing community are typically accurate and fast, but sacrifice flexibility by assuming the atmosphere or ocean is composed of plane-parallel layers. 

Monte Carlo forward models can handle more complex scenarios such as 3D spatial heterogeneity, but are relatively slower. 

We propose looking to the computer graphics community for inspiration to improve the statistical efficiency of Monte Carlo forward models and explore new approaches to inverse models for remote sensing. 

In Part 1 of this work, we examine the evolution of radiative transfer models in computer graphics and highlight recent advancements that have the potential to push forward models in remote sensing beyond their current periphery of realism.
{% endblock %}

{% block content %}
<a href="/files/unifying-part1-2024/salesin24unifying1.pdf" target="_blank"><img src="/images/research/unifying-part1-2024/salesin24unifying1_Page_01.jpg"/></a>
{% endblock %}