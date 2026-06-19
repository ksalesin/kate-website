{% extends "_includes/base.njk" %}

{% block sidebar %}

## DIY hyperspectral imaging via polarization-induced spectral filters

Proceedings of ICCP, August 2022

Authors: Katherine Salesin, <a href="https://darioseyb.com/" target="_blank">Dario Seyb</a>, Sarah Friday, and <a href="https://cs.dartmouth.edu/~wjarosz/" target="_blank">Wojciech Jarosz</a>

<ul class="link-list">
    <li><a href="/files/diy-hyperspectral-2022/salesin22DIY.pdf" target="_blank">Paper (PDF)</a></li>
    <li><a href="https://doi.org/10/jgzs" target="_blank">Paper (DOI)</a></li>
    <li><a href="/files/diy-hyperspectral-2022/salesin22DIY-supplemental.pdf" target="_blank">Supplemental</a></li>
    <li><a href="/files/diy-hyperspectral-2022/salesin22DIY-tutorial.pdf" target="_blank">Tutorial</a></li>
    <li><a href="/files/diy-hyperspectral-2022/salesin22DIY-slides.pdf" target="_blank">Slides</a></li>
    <li><a href="https://github.com/ksalesin/diy-hyperspectral" target="_blank">Code</a></li>
</ul>

We propose a novel design for a do-it-yourself hyperspectral imaging system which operates by taking multiple photographs through tunable, polarization-induced, spectral filters. 

Prior approaches in this do-it-yourself arena achieve hyperspectral imaging by selecting from a discrete set of spectra baked into existing products. 

In contrast, our approach is capable of generating a continuous family of broadband transmission spectra by simple rotations of stacked polarizers and waveplates. 

This greatly expands the potential range of representable spectra from a fixed-dimensional to an arbitrary-dimensional space. 

We analyze the theoretical spectral gamut of our approach and demonstrate its viability for spectral surface reflectance reconstruction both in simulation and with a low-cost physical prototype. 

Our prototype demonstrates that our approach can achieve comparable quality to prior work at reduced cost, while the new design space holds ample opportunity for increased quality and flexibility with professional manufacturing.
{% endblock %}

{% block content %}
<img src="/images/research/diy-hyperspectral-2022/salesin22DIY-teaser.jpg"/>

<a href="/files/diy-hyperspectral-2022/salesin22DIY.pdf" target="_blank"><img src="/images/research/diy-hyperspectral-2022/salesin22DIY_Page_01.jpg"/></a>
{% endblock %}