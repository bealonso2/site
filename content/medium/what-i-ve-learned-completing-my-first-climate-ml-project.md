---
title: What I’ve Learned Completing my First Climate ML Project
description: Sharing how machine learning and Earth observation can be used to communicate climate science.
permalink: /medium/what-i-ve-learned-completing-my-first-climate-ml-project/
date: 2024-11-07T13:11:57.726Z
updated: 2024-11-07T13:11:57.726Z
image: /img/medium/what-i-ve-learned-completing-my-first-climate-ml-project/01.webp
original_url: https://medium.com/@thebrianalonso/what-ive-learned-completing-my-first-climate-ml-project-0d12d4031f50
---

Using my climate angst to contribute to solutions.

---

![](/img/medium/what-i-ve-learned-completing-my-first-climate-ml-project/01.webp)

Image from my visit in 2019

---

As a young adult, I feel anxious about the climate. Human-fueled effects of the climate crisis are becoming apparent _now_. This is not a problem for future generations to deal with. Solutions are required now.

As a result, I’ve decided to make this the purpose of my life’s work. To fulfill this mission, I’ve gone down a rabbit hole of learning what I can and figuring out how I can contribute to solutions.

Developing electric aircraft and climate education were two initial ideas for ways I could contribute with my set of skills. But now I believe that I’ve arrived at my Ikigai — the center of what I love, what I am good at, what I can be paid for, and most importantly — what the world needs:

**Climate machine learning.**

In this article, I give a background of machine learning and its applicability to the climate crisis, share my project, and discuss what I’ve learned about the field of Earth observation.

### **What is Machine Learning?**

Machine learning (ML) is a powerful way to use computers. Instead of a developer or scientist programming a computer to do something, the programmer feeds the computer data to _learn_ from. The computer essentially figures the algorithm out itself.

ML is a very multidisciplinary field. It draws on principles from computer science, statistics, mathematics, and domain-specific knowledge to produce useful models.

The recent serge in ML progress has been enabled by many recent advances in computer engineering and computer science. Progress has been driven by big data, cloud computing, specialized hardware like GPUs, and advanced deep learning algorithms.

The cornerstone of this seemingly magic power to learn how to do a task without explicit programming is large datasets. By analyzing these, ML models can be trained to solve problems involving pattern recognition, predictions from data, and tasks requiring automation or insights from complex, high-dimensional datasets.

#### **Why is ML Applicable to the Climate Crisis?**

**Pattern Recognition**

ML can be applied to optimizing energy usage within buildings and in entire grids. WattTime ([watttime.org](http://watttime.org)) is one of the most well-known operators in this industry. They are answering the questions:

- **When should we use electricity?**: The timing of demand on the grid can go a long way in reducing emissions by making use of surplus energy from renewable sources.
- **Where should we site wind and solar?**: While we are transitioning to renewables, it is important to prioritize building in places that have a relatively dirty electric grid to displace more emissions.
- **Which suppliers should we procure from?**: Letting people choose same-cost lower-emitting goods are an easy way to reduce emissions.

**High-Dimensional Data**

Climate and weather models are high-dimension models of complex systems. ML enhances the accuracy of these models enabling more precise predictions of weather, extreme events, and long-term climate effects.

**Image Recognition**

Image analysis is already a widely used application of ML to the climate.

- **Emissions Tracking**: ML algorithms can analyze satellite and sensor data to monitor greenhouse gas emissions in real-time, helping enforce emissions regulations and track progress on climate goals. (See [climatetrace.org](http://climatetrace.org))
- **Wildfire Detection and Disaster Response**: By analyzing satellite images and weather data, ML can predict wildfires and other natural disasters, improving early warning systems and emergency response.
- **Sustainable Agriculture**: ML improves crop yield predictions, soil health monitoring, and water management, leading to more sustainable farming practices.

Image recognition is the area of climate ML that I have been looking at in my first climate ML project.

**Ikigai**

As an aerospace engineer who spends most of their day writing code, ML turns out to be a closely-related field. Some of the problems I am solving in the aerospace world also involve terabyte-scale data sets. Python, the language of ML, is also the language of the stress engineering world when work isn’t being done in Excel/VBA.

With the needs of the world, my skillset, interest in the climate crisis, and applicability of ML to the climate — I have found my ikigai.

### **My First Project**

![](/img/medium/what-i-ve-learned-completing-my-first-climate-ml-project/02.webp)

[See Code Here](https://github.com/bealonso2/Sandbox/blob/78bb73f2f4271ffecfc449e96641e4b3f75dea16/Glacier/Small%20Glacier.ipynb)

In 2019, I had the opportunity to visit the Vatnajökull glacier in Iceland with my mom. The landscape across the country seemed extra-terrestrial. But this glacier was truly on another level of natural beauty.

For my first dive into climate ML, I wanted to answer the question: **can I predict and show someone how the glacier might recess over the coming decades?**

To achieve this, I hoped to set up a long-term short memory (LTSM) neural network to essentially perform a temporal (time-based) regression on the glacier area.

The LTSM model was selected because it maintains a “memory” of previous information. Unlike standard recurrent neural networks (RNNs), LSTMs have special units called _memory cells_ allowing them to learn long-term dependencies. This makes LSTMs especially effective for tasks where context or historical information is essential, like speech recognition, financial forecasting, and weather prediction (like glacial coverage).

Google Earth Engine (discussed later) provides open access to data sources such as Landsat which captured this glacier from 2015 to 2022.

I computed normalized difference snow index (NDSI) to capture the outline of the glacier for each image and exported that band in the form of a GeoTIFF.

The LTSM model (implemented using PyTorch) was trained on a the small sequence of data I acquired and made an inference for 2023 based on the full sequence of data.

#### Lessons Learned

Even with a low learning rate and dropout between layers, I could not prevent the model from overfitting my tiny data set.

I believe my temporal resolution was not high enough to produce meaningful results and the model wasn’t being forced to learn — the loss function optimized towards “just output the last tensor in the sequence”.

Additionally, I only tried to model one portion of one glacier. Maybe training with different glaciers could have helped.

Even though I did not achieve the intended goal of the project, I have identified gaps to fill in my climate ML knowledge.

### **Climate ML Masters**

Inspired by my lack of knowledge in this field, I am creating a program to get someone up to speed with machine learning, remote sensing and Earth observation, climate science, and computing infrastructure so that they can complete a capstone climate modeling project.

[To facilitate this, I am developing an unofficial master’s degree program in Climate Machine Learning.](https://github.com/bealonso2/climate-ml-masters)

Hopefully this course will be accessible to anyone with a STEM background hoping to make a difference in the climate crisis.

### **Learning about Earth Observation**

Through completing this project, I have learned a lot about the field of Earth observation (EO). Two foundational open-source tools in this field are Landsat and Google Earth Engine.

#### **Landsat**

The Landsat program, launched by NASA and the USGS in 1972, has provided continuous multi-spectral images of Earth, enabling detailed monitoring of land cover, vegetation, and environmental change.

With each satellite upgrade, including Landsat 7, 8, and the 2021 launch of Landsat 9, the program has improved in accuracy and scope, supporting global research on agriculture, forestry, urban growth, and climate change for nearly 50 years.

#### **Google Earth Engine**

In 2008, the USGS opened the entire Landsat archive to the public, enabling global access to its satellite data for environmental monitoring, urban planning, agriculture, and climate studies. This open-source policy led to a surge in downloads and spurred innovation in remote sensing.

Google Earth Engine (GEE) launched in 2010, leveraging this freely available Landsat data with a cloud-based platform, allowing users to analyze and visualize large-scale satellite data without high-powered computing.

For my project, I used GEE’s browser-based interface and JavaScript to gather data, though the client-side and server-side distinction presented a learning curve. While GEE’s server-side tools are valuable, I found the interface could be more intuitive for client-side scripting. In future projects, I plan to explore GEE’s Python API through Google Colab for a potentially smoother experience.

#### **Landsat Limitations and Alternatives**

As I learned in my small ML project, the Landsat program has certain limitations. Its 16-day revisit interval restricts the frequency of data collection and the 30-meter spatial resolution lacks the finer detail required for other EO projects. Cloud cover was also be an issue for my project which reduced the data quality and availability.

To address these gaps, alternative satellite programs provide higher frequency, better resolution, or all-weather capabilities (radar-based satellites). For example, Sentinel-2 offers a 5-day revisit with 10-meter resolution, and PlanetScope provides near-daily imagery at 3–5 meters, ideal for crop monitoring and disaster response.

---

Thank you for reading! I hope you are energized by this topic as I am.
