{% extends "_includes/base.njk" %}

{% block sidebar %}

## Combining point and line samples for direct illumination

Computer Graphics Forum (Proceedings of EGSR), 38(4), July 2019

Authors: Katherine Salesin and <a href="https://cs.dartmouth.edu/~wjarosz/" target="_blank">Wojciech Jarosz</a>

<ul class="link-list">
    <li><a href="/files/line-sampling-2019/salesin19combining.pdf" target="_blank">Paper (PDF)</a></li>
    <li><a href="http://dx.doi.org/10.1111/cgf.13779" target="_blank">Paper (DOI)</a></li>
    <li><a href="/files/line-sampling-2019/salesin19combining-supplemental.pdf" target="_blank">Supplemental</a></li>
    <li><a href="/files/line-sampling-2019/salesin19combining-slides.pdf" target="_blank">Slides</a></li>
    <li><a href="https://github.com/ksalesin/point-line-mis" target="_blank">Code</a></li>
</ul>

We develop a unified framework for combining point and line samples in direct lighting calculations. 

While line samples have proven beneficial in a variety of rendering contexts, their application in direct lighting has been limited due to a lack of formulas for evaluating advanced BRDFs along a line and performance tied to the orientation of occluders in the scene. 

We lift these limitations by elevating line samples to a shared higher-dimensional space with point samples. 

Our key insight is to separate the probability distribution functions of line samples and points that lie along a line sample. 

This simple conceptual change allows us to apply multiple importance sampling (MIS) between points and lines, and lines with each other, in order to leverage their respective strengths. 

We also show how to improve the convergence rate of the MIS combination in unoccluded regions in an unbiased way using a novel discontinuity-smoothing balance heuristic. 

We verify through a set of rendering experiments that our proposed MISing of points and lines, and lines with each other, reduces variance of the direct lighting estimate while supporting an increased range of BSDFs compared to analytic line integration.
{% endblock %}

{% block content %}
<a href="/files/line-sampling-2019/salesin19combining.pdf" target="_blank"><img src="/images/research/line-sampling-2019/salesin19combining_Page_01.jpg"/></a>
{% endblock %}