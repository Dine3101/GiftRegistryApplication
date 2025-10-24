/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 95.0, "minX": 0.0, "maxY": 1057.0, "series": [{"data": [[0.0, 95.0], [0.1, 95.0], [0.2, 95.0], [0.3, 95.0], [0.4, 95.0], [0.5, 95.0], [0.6, 95.0], [0.7, 95.0], [0.8, 95.0], [0.9, 95.0], [1.0, 95.0], [1.1, 95.0], [1.2, 95.0], [1.3, 95.0], [1.4, 95.0], [1.5, 96.0], [1.6, 96.0], [1.7, 96.0], [1.8, 96.0], [1.9, 96.0], [2.0, 97.0], [2.1, 97.0], [2.2, 97.0], [2.3, 97.0], [2.4, 97.0], [2.5, 97.0], [2.6, 97.0], [2.7, 97.0], [2.8, 97.0], [2.9, 97.0], [3.0, 97.0], [3.1, 97.0], [3.2, 97.0], [3.3, 97.0], [3.4, 97.0], [3.5, 98.0], [3.6, 98.0], [3.7, 98.0], [3.8, 98.0], [3.9, 98.0], [4.0, 116.0], [4.1, 116.0], [4.2, 116.0], [4.3, 116.0], [4.4, 116.0], [4.5, 124.0], [4.6, 124.0], [4.7, 124.0], [4.8, 124.0], [4.9, 124.0], [5.0, 146.0], [5.1, 146.0], [5.2, 146.0], [5.3, 146.0], [5.4, 146.0], [5.5, 146.0], [5.6, 146.0], [5.7, 146.0], [5.8, 146.0], [5.9, 146.0], [6.0, 151.0], [6.1, 151.0], [6.2, 151.0], [6.3, 151.0], [6.4, 151.0], [6.5, 152.0], [6.6, 152.0], [6.7, 152.0], [6.8, 152.0], [6.9, 152.0], [7.0, 153.0], [7.1, 153.0], [7.2, 153.0], [7.3, 153.0], [7.4, 153.0], [7.5, 153.0], [7.6, 153.0], [7.7, 153.0], [7.8, 153.0], [7.9, 153.0], [8.0, 160.0], [8.1, 160.0], [8.2, 160.0], [8.3, 160.0], [8.4, 160.0], [8.5, 160.0], [8.6, 160.0], [8.7, 160.0], [8.8, 160.0], [8.9, 160.0], [9.0, 167.0], [9.1, 167.0], [9.2, 167.0], [9.3, 167.0], [9.4, 167.0], [9.5, 169.0], [9.6, 169.0], [9.7, 169.0], [9.8, 169.0], [9.9, 169.0], [10.0, 174.0], [10.1, 174.0], [10.2, 174.0], [10.3, 174.0], [10.4, 174.0], [10.5, 174.0], [10.6, 174.0], [10.7, 174.0], [10.8, 174.0], [10.9, 174.0], [11.0, 186.0], [11.1, 186.0], [11.2, 186.0], [11.3, 186.0], [11.4, 186.0], [11.5, 193.0], [11.6, 193.0], [11.7, 193.0], [11.8, 193.0], [11.9, 193.0], [12.0, 197.0], [12.1, 197.0], [12.2, 197.0], [12.3, 197.0], [12.4, 197.0], [12.5, 210.0], [12.6, 210.0], [12.7, 210.0], [12.8, 210.0], [12.9, 210.0], [13.0, 221.0], [13.1, 221.0], [13.2, 221.0], [13.3, 221.0], [13.4, 221.0], [13.5, 223.0], [13.6, 223.0], [13.7, 223.0], [13.8, 223.0], [13.9, 223.0], [14.0, 223.0], [14.1, 223.0], [14.2, 223.0], [14.3, 223.0], [14.4, 223.0], [14.5, 229.0], [14.6, 229.0], [14.7, 229.0], [14.8, 229.0], [14.9, 229.0], [15.0, 232.0], [15.1, 232.0], [15.2, 232.0], [15.3, 232.0], [15.4, 232.0], [15.5, 236.0], [15.6, 236.0], [15.7, 236.0], [15.8, 236.0], [15.9, 236.0], [16.0, 239.0], [16.1, 239.0], [16.2, 239.0], [16.3, 239.0], [16.4, 239.0], [16.5, 248.0], [16.6, 248.0], [16.7, 248.0], [16.8, 248.0], [16.9, 248.0], [17.0, 251.0], [17.1, 251.0], [17.2, 251.0], [17.3, 251.0], [17.4, 251.0], [17.5, 252.0], [17.6, 252.0], [17.7, 252.0], [17.8, 252.0], [17.9, 252.0], [18.0, 252.0], [18.1, 252.0], [18.2, 252.0], [18.3, 252.0], [18.4, 252.0], [18.5, 255.0], [18.6, 255.0], [18.7, 255.0], [18.8, 255.0], [18.9, 255.0], [19.0, 258.0], [19.1, 258.0], [19.2, 258.0], [19.3, 258.0], [19.4, 258.0], [19.5, 259.0], [19.6, 259.0], [19.7, 259.0], [19.8, 259.0], [19.9, 259.0], [20.0, 262.0], [20.1, 262.0], [20.2, 262.0], [20.3, 262.0], [20.4, 262.0], [20.5, 262.0], [20.6, 262.0], [20.7, 262.0], [20.8, 262.0], [20.9, 262.0], [21.0, 264.0], [21.1, 264.0], [21.2, 264.0], [21.3, 264.0], [21.4, 264.0], [21.5, 265.0], [21.6, 265.0], [21.7, 265.0], [21.8, 265.0], [21.9, 265.0], [22.0, 275.0], [22.1, 275.0], [22.2, 275.0], [22.3, 275.0], [22.4, 275.0], [22.5, 276.0], [22.6, 276.0], [22.7, 276.0], [22.8, 276.0], [22.9, 276.0], [23.0, 281.0], [23.1, 281.0], [23.2, 281.0], [23.3, 281.0], [23.4, 281.0], [23.5, 283.0], [23.6, 283.0], [23.7, 283.0], [23.8, 283.0], [23.9, 283.0], [24.0, 284.0], [24.1, 284.0], [24.2, 284.0], [24.3, 284.0], [24.4, 284.0], [24.5, 287.0], [24.6, 287.0], [24.7, 287.0], [24.8, 287.0], [24.9, 287.0], [25.0, 289.0], [25.1, 289.0], [25.2, 289.0], [25.3, 289.0], [25.4, 289.0], [25.5, 295.0], [25.6, 295.0], [25.7, 295.0], [25.8, 295.0], [25.9, 295.0], [26.0, 299.0], [26.1, 299.0], [26.2, 299.0], [26.3, 299.0], [26.4, 299.0], [26.5, 303.0], [26.6, 303.0], [26.7, 303.0], [26.8, 303.0], [26.9, 303.0], [27.0, 304.0], [27.1, 304.0], [27.2, 304.0], [27.3, 304.0], [27.4, 304.0], [27.5, 307.0], [27.6, 307.0], [27.7, 307.0], [27.8, 307.0], [27.9, 307.0], [28.0, 310.0], [28.1, 310.0], [28.2, 310.0], [28.3, 310.0], [28.4, 310.0], [28.5, 316.0], [28.6, 316.0], [28.7, 316.0], [28.8, 316.0], [28.9, 316.0], [29.0, 323.0], [29.1, 323.0], [29.2, 323.0], [29.3, 323.0], [29.4, 323.0], [29.5, 325.0], [29.6, 325.0], [29.7, 325.0], [29.8, 325.0], [29.9, 325.0], [30.0, 326.0], [30.1, 326.0], [30.2, 326.0], [30.3, 326.0], [30.4, 326.0], [30.5, 328.0], [30.6, 328.0], [30.7, 328.0], [30.8, 328.0], [30.9, 328.0], [31.0, 329.0], [31.1, 329.0], [31.2, 329.0], [31.3, 329.0], [31.4, 329.0], [31.5, 330.0], [31.6, 330.0], [31.7, 330.0], [31.8, 330.0], [31.9, 330.0], [32.0, 347.0], [32.1, 347.0], [32.2, 347.0], [32.3, 347.0], [32.4, 347.0], [32.5, 349.0], [32.6, 349.0], [32.7, 349.0], [32.8, 349.0], [32.9, 349.0], [33.0, 352.0], [33.1, 352.0], [33.2, 352.0], [33.3, 352.0], [33.4, 352.0], [33.5, 354.0], [33.6, 354.0], [33.7, 354.0], [33.8, 354.0], [33.9, 354.0], [34.0, 357.0], [34.1, 357.0], [34.2, 357.0], [34.3, 357.0], [34.4, 357.0], [34.5, 362.0], [34.6, 362.0], [34.7, 362.0], [34.8, 362.0], [34.9, 362.0], [35.0, 363.0], [35.1, 363.0], [35.2, 363.0], [35.3, 363.0], [35.4, 363.0], [35.5, 365.0], [35.6, 365.0], [35.7, 365.0], [35.8, 365.0], [35.9, 365.0], [36.0, 366.0], [36.1, 366.0], [36.2, 366.0], [36.3, 366.0], [36.4, 366.0], [36.5, 368.0], [36.6, 368.0], [36.7, 368.0], [36.8, 368.0], [36.9, 368.0], [37.0, 368.0], [37.1, 368.0], [37.2, 368.0], [37.3, 368.0], [37.4, 368.0], [37.5, 370.0], [37.6, 370.0], [37.7, 370.0], [37.8, 370.0], [37.9, 370.0], [38.0, 371.0], [38.1, 371.0], [38.2, 371.0], [38.3, 371.0], [38.4, 371.0], [38.5, 371.0], [38.6, 371.0], [38.7, 371.0], [38.8, 371.0], [38.9, 371.0], [39.0, 372.0], [39.1, 372.0], [39.2, 372.0], [39.3, 372.0], [39.4, 372.0], [39.5, 372.0], [39.6, 372.0], [39.7, 372.0], [39.8, 372.0], [39.9, 372.0], [40.0, 373.0], [40.1, 373.0], [40.2, 373.0], [40.3, 373.0], [40.4, 373.0], [40.5, 373.0], [40.6, 373.0], [40.7, 373.0], [40.8, 373.0], [40.9, 373.0], [41.0, 382.0], [41.1, 382.0], [41.2, 382.0], [41.3, 382.0], [41.4, 382.0], [41.5, 382.0], [41.6, 382.0], [41.7, 382.0], [41.8, 382.0], [41.9, 382.0], [42.0, 383.0], [42.1, 383.0], [42.2, 383.0], [42.3, 383.0], [42.4, 383.0], [42.5, 385.0], [42.6, 385.0], [42.7, 385.0], [42.8, 385.0], [42.9, 385.0], [43.0, 386.0], [43.1, 386.0], [43.2, 386.0], [43.3, 386.0], [43.4, 386.0], [43.5, 386.0], [43.6, 386.0], [43.7, 386.0], [43.8, 386.0], [43.9, 386.0], [44.0, 388.0], [44.1, 388.0], [44.2, 388.0], [44.3, 388.0], [44.4, 388.0], [44.5, 388.0], [44.6, 388.0], [44.7, 388.0], [44.8, 388.0], [44.9, 388.0], [45.0, 389.0], [45.1, 389.0], [45.2, 389.0], [45.3, 389.0], [45.4, 389.0], [45.5, 391.0], [45.6, 391.0], [45.7, 391.0], [45.8, 391.0], [45.9, 391.0], [46.0, 391.0], [46.1, 391.0], [46.2, 391.0], [46.3, 391.0], [46.4, 391.0], [46.5, 392.0], [46.6, 392.0], [46.7, 392.0], [46.8, 392.0], [46.9, 392.0], [47.0, 393.0], [47.1, 393.0], [47.2, 393.0], [47.3, 393.0], [47.4, 393.0], [47.5, 394.0], [47.6, 394.0], [47.7, 394.0], [47.8, 394.0], [47.9, 394.0], [48.0, 395.0], [48.1, 395.0], [48.2, 395.0], [48.3, 395.0], [48.4, 395.0], [48.5, 396.0], [48.6, 396.0], [48.7, 396.0], [48.8, 396.0], [48.9, 396.0], [49.0, 398.0], [49.1, 398.0], [49.2, 398.0], [49.3, 398.0], [49.4, 398.0], [49.5, 399.0], [49.6, 399.0], [49.7, 399.0], [49.8, 399.0], [49.9, 399.0], [50.0, 400.0], [50.1, 400.0], [50.2, 400.0], [50.3, 400.0], [50.4, 400.0], [50.5, 404.0], [50.6, 404.0], [50.7, 404.0], [50.8, 404.0], [50.9, 404.0], [51.0, 404.0], [51.1, 404.0], [51.2, 404.0], [51.3, 404.0], [51.4, 404.0], [51.5, 419.0], [51.6, 419.0], [51.7, 419.0], [51.8, 419.0], [51.9, 419.0], [52.0, 421.0], [52.1, 421.0], [52.2, 421.0], [52.3, 421.0], [52.4, 421.0], [52.5, 422.0], [52.6, 422.0], [52.7, 422.0], [52.8, 422.0], [52.9, 422.0], [53.0, 424.0], [53.1, 424.0], [53.2, 424.0], [53.3, 424.0], [53.4, 424.0], [53.5, 425.0], [53.6, 425.0], [53.7, 425.0], [53.8, 425.0], [53.9, 425.0], [54.0, 427.0], [54.1, 427.0], [54.2, 427.0], [54.3, 427.0], [54.4, 427.0], [54.5, 428.0], [54.6, 428.0], [54.7, 428.0], [54.8, 428.0], [54.9, 428.0], [55.0, 433.0], [55.1, 433.0], [55.2, 433.0], [55.3, 433.0], [55.4, 433.0], [55.5, 434.0], [55.6, 434.0], [55.7, 434.0], [55.8, 434.0], [55.9, 434.0], [56.0, 436.0], [56.1, 436.0], [56.2, 436.0], [56.3, 436.0], [56.4, 436.0], [56.5, 437.0], [56.6, 437.0], [56.7, 437.0], [56.8, 437.0], [56.9, 437.0], [57.0, 444.0], [57.1, 444.0], [57.2, 444.0], [57.3, 444.0], [57.4, 444.0], [57.5, 447.0], [57.6, 447.0], [57.7, 447.0], [57.8, 447.0], [57.9, 447.0], [58.0, 449.0], [58.1, 449.0], [58.2, 449.0], [58.3, 449.0], [58.4, 449.0], [58.5, 465.0], [58.6, 465.0], [58.7, 465.0], [58.8, 465.0], [58.9, 465.0], [59.0, 467.0], [59.1, 467.0], [59.2, 467.0], [59.3, 467.0], [59.4, 467.0], [59.5, 484.0], [59.6, 484.0], [59.7, 484.0], [59.8, 484.0], [59.9, 484.0], [60.0, 489.0], [60.1, 489.0], [60.2, 489.0], [60.3, 489.0], [60.4, 489.0], [60.5, 492.0], [60.6, 492.0], [60.7, 492.0], [60.8, 492.0], [60.9, 492.0], [61.0, 493.0], [61.1, 493.0], [61.2, 493.0], [61.3, 493.0], [61.4, 493.0], [61.5, 497.0], [61.6, 497.0], [61.7, 497.0], [61.8, 497.0], [61.9, 497.0], [62.0, 501.0], [62.1, 501.0], [62.2, 501.0], [62.3, 501.0], [62.4, 501.0], [62.5, 511.0], [62.6, 511.0], [62.7, 511.0], [62.8, 511.0], [62.9, 511.0], [63.0, 513.0], [63.1, 513.0], [63.2, 513.0], [63.3, 513.0], [63.4, 513.0], [63.5, 518.0], [63.6, 518.0], [63.7, 518.0], [63.8, 518.0], [63.9, 518.0], [64.0, 519.0], [64.1, 519.0], [64.2, 519.0], [64.3, 519.0], [64.4, 519.0], [64.5, 519.0], [64.6, 519.0], [64.7, 519.0], [64.8, 519.0], [64.9, 519.0], [65.0, 520.0], [65.1, 520.0], [65.2, 520.0], [65.3, 520.0], [65.4, 520.0], [65.5, 524.0], [65.6, 524.0], [65.7, 524.0], [65.8, 524.0], [65.9, 524.0], [66.0, 529.0], [66.1, 529.0], [66.2, 529.0], [66.3, 529.0], [66.4, 529.0], [66.5, 538.0], [66.6, 538.0], [66.7, 538.0], [66.8, 538.0], [66.9, 538.0], [67.0, 538.0], [67.1, 538.0], [67.2, 538.0], [67.3, 538.0], [67.4, 538.0], [67.5, 543.0], [67.6, 543.0], [67.7, 543.0], [67.8, 543.0], [67.9, 543.0], [68.0, 546.0], [68.1, 546.0], [68.2, 546.0], [68.3, 546.0], [68.4, 546.0], [68.5, 548.0], [68.6, 548.0], [68.7, 548.0], [68.8, 548.0], [68.9, 548.0], [69.0, 563.0], [69.1, 563.0], [69.2, 563.0], [69.3, 563.0], [69.4, 563.0], [69.5, 564.0], [69.6, 564.0], [69.7, 564.0], [69.8, 564.0], [69.9, 564.0], [70.0, 564.0], [70.1, 564.0], [70.2, 564.0], [70.3, 564.0], [70.4, 564.0], [70.5, 565.0], [70.6, 565.0], [70.7, 565.0], [70.8, 565.0], [70.9, 565.0], [71.0, 568.0], [71.1, 568.0], [71.2, 568.0], [71.3, 568.0], [71.4, 568.0], [71.5, 570.0], [71.6, 570.0], [71.7, 570.0], [71.8, 570.0], [71.9, 570.0], [72.0, 574.0], [72.1, 574.0], [72.2, 574.0], [72.3, 574.0], [72.4, 574.0], [72.5, 582.0], [72.6, 582.0], [72.7, 582.0], [72.8, 582.0], [72.9, 582.0], [73.0, 590.0], [73.1, 590.0], [73.2, 590.0], [73.3, 590.0], [73.4, 590.0], [73.5, 593.0], [73.6, 593.0], [73.7, 593.0], [73.8, 593.0], [73.9, 593.0], [74.0, 602.0], [74.1, 602.0], [74.2, 602.0], [74.3, 602.0], [74.4, 602.0], [74.5, 603.0], [74.6, 603.0], [74.7, 603.0], [74.8, 603.0], [74.9, 603.0], [75.0, 607.0], [75.1, 607.0], [75.2, 607.0], [75.3, 607.0], [75.4, 607.0], [75.5, 611.0], [75.6, 611.0], [75.7, 611.0], [75.8, 611.0], [75.9, 611.0], [76.0, 626.0], [76.1, 626.0], [76.2, 626.0], [76.3, 626.0], [76.4, 626.0], [76.5, 632.0], [76.6, 632.0], [76.7, 632.0], [76.8, 632.0], [76.9, 632.0], [77.0, 639.0], [77.1, 639.0], [77.2, 639.0], [77.3, 639.0], [77.4, 639.0], [77.5, 652.0], [77.6, 652.0], [77.7, 652.0], [77.8, 652.0], [77.9, 652.0], [78.0, 660.0], [78.1, 660.0], [78.2, 660.0], [78.3, 660.0], [78.4, 660.0], [78.5, 675.0], [78.6, 675.0], [78.7, 675.0], [78.8, 675.0], [78.9, 675.0], [79.0, 694.0], [79.1, 694.0], [79.2, 694.0], [79.3, 694.0], [79.4, 694.0], [79.5, 695.0], [79.6, 695.0], [79.7, 695.0], [79.8, 695.0], [79.9, 695.0], [80.0, 698.0], [80.1, 698.0], [80.2, 698.0], [80.3, 698.0], [80.4, 698.0], [80.5, 702.0], [80.6, 702.0], [80.7, 702.0], [80.8, 702.0], [80.9, 702.0], [81.0, 721.0], [81.1, 721.0], [81.2, 721.0], [81.3, 721.0], [81.4, 721.0], [81.5, 722.0], [81.6, 722.0], [81.7, 722.0], [81.8, 722.0], [81.9, 722.0], [82.0, 731.0], [82.1, 731.0], [82.2, 731.0], [82.3, 731.0], [82.4, 731.0], [82.5, 736.0], [82.6, 736.0], [82.7, 736.0], [82.8, 736.0], [82.9, 736.0], [83.0, 739.0], [83.1, 739.0], [83.2, 739.0], [83.3, 739.0], [83.4, 739.0], [83.5, 739.0], [83.6, 739.0], [83.7, 739.0], [83.8, 739.0], [83.9, 739.0], [84.0, 741.0], [84.1, 741.0], [84.2, 741.0], [84.3, 741.0], [84.4, 741.0], [84.5, 741.0], [84.6, 741.0], [84.7, 741.0], [84.8, 741.0], [84.9, 741.0], [85.0, 749.0], [85.1, 749.0], [85.2, 749.0], [85.3, 749.0], [85.4, 749.0], [85.5, 750.0], [85.6, 750.0], [85.7, 750.0], [85.8, 750.0], [85.9, 750.0], [86.0, 759.0], [86.1, 759.0], [86.2, 759.0], [86.3, 759.0], [86.4, 759.0], [86.5, 770.0], [86.6, 770.0], [86.7, 770.0], [86.8, 770.0], [86.9, 770.0], [87.0, 771.0], [87.1, 771.0], [87.2, 771.0], [87.3, 771.0], [87.4, 771.0], [87.5, 772.0], [87.6, 772.0], [87.7, 772.0], [87.8, 772.0], [87.9, 772.0], [88.0, 777.0], [88.1, 777.0], [88.2, 777.0], [88.3, 777.0], [88.4, 777.0], [88.5, 787.0], [88.6, 787.0], [88.7, 787.0], [88.8, 787.0], [88.9, 787.0], [89.0, 797.0], [89.1, 797.0], [89.2, 797.0], [89.3, 797.0], [89.4, 797.0], [89.5, 811.0], [89.6, 811.0], [89.7, 811.0], [89.8, 811.0], [89.9, 811.0], [90.0, 823.0], [90.1, 823.0], [90.2, 823.0], [90.3, 823.0], [90.4, 823.0], [90.5, 828.0], [90.6, 828.0], [90.7, 828.0], [90.8, 828.0], [90.9, 828.0], [91.0, 831.0], [91.1, 831.0], [91.2, 831.0], [91.3, 831.0], [91.4, 831.0], [91.5, 833.0], [91.6, 833.0], [91.7, 833.0], [91.8, 833.0], [91.9, 833.0], [92.0, 835.0], [92.1, 835.0], [92.2, 835.0], [92.3, 835.0], [92.4, 835.0], [92.5, 838.0], [92.6, 838.0], [92.7, 838.0], [92.8, 838.0], [92.9, 838.0], [93.0, 838.0], [93.1, 838.0], [93.2, 838.0], [93.3, 838.0], [93.4, 838.0], [93.5, 841.0], [93.6, 841.0], [93.7, 841.0], [93.8, 841.0], [93.9, 841.0], [94.0, 841.0], [94.1, 841.0], [94.2, 841.0], [94.3, 841.0], [94.4, 841.0], [94.5, 844.0], [94.6, 844.0], [94.7, 844.0], [94.8, 844.0], [94.9, 844.0], [95.0, 854.0], [95.1, 854.0], [95.2, 854.0], [95.3, 854.0], [95.4, 854.0], [95.5, 857.0], [95.6, 857.0], [95.7, 857.0], [95.8, 857.0], [95.9, 857.0], [96.0, 862.0], [96.1, 862.0], [96.2, 862.0], [96.3, 862.0], [96.4, 862.0], [96.5, 866.0], [96.6, 866.0], [96.7, 866.0], [96.8, 866.0], [96.9, 866.0], [97.0, 869.0], [97.1, 869.0], [97.2, 869.0], [97.3, 869.0], [97.4, 869.0], [97.5, 889.0], [97.6, 889.0], [97.7, 889.0], [97.8, 889.0], [97.9, 889.0], [98.0, 893.0], [98.1, 893.0], [98.2, 893.0], [98.3, 893.0], [98.4, 893.0], [98.5, 909.0], [98.6, 909.0], [98.7, 909.0], [98.8, 909.0], [98.9, 909.0], [99.0, 913.0], [99.1, 913.0], [99.2, 913.0], [99.3, 913.0], [99.4, 913.0], [99.5, 1057.0], [99.6, 1057.0], [99.7, 1057.0], [99.8, 1057.0], [99.9, 1057.0]], "isOverall": false, "label": "ProductService-Get", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 47.0, "series": [{"data": [[0.0, 8.0], [300.0, 47.0], [600.0, 13.0], [700.0, 18.0], [100.0, 17.0], [200.0, 28.0], [400.0, 24.0], [800.0, 18.0], [900.0, 2.0], [500.0, 24.0], [1000.0, 1.0]], "isOverall": false, "label": "ProductService-Get", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 25.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 111.0, "series": [{"data": [[0.0, 111.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 64.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [[3.0, 25.0]], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 3.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 55.92999999999998, "minX": 1.7596914E12, "maxY": 55.92999999999998, "series": [{"data": [[1.7596914E12, 55.92999999999998]], "isOverall": false, "label": "GiftRegistry-backend", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7596914E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 163.69230769230768, "minX": 1.0, "maxY": 913.0, "series": [{"data": [[2.0, 854.0], [4.0, 830.5], [7.0, 889.0], [8.0, 913.0], [10.0, 875.0], [11.0, 841.0], [12.0, 835.0], [14.0, 812.5], [15.0, 838.0], [16.0, 811.0], [18.0, 847.5], [19.0, 831.0], [20.0, 841.0], [21.0, 844.0], [22.0, 750.0], [24.0, 736.5], [25.0, 739.0], [26.0, 741.0], [27.0, 770.0], [28.0, 759.0], [29.0, 722.0], [30.0, 741.0], [31.0, 675.0], [33.0, 731.0], [32.0, 694.0], [35.0, 730.0], [36.0, 772.0], [39.0, 777.0], [38.0, 742.5], [41.0, 656.0], [43.0, 698.0], [42.0, 787.0], [45.0, 291.14285714285717], [44.0, 174.0], [47.0, 389.0], [46.0, 424.0], [49.0, 163.69230769230768], [48.0, 281.5], [51.0, 386.6], [50.0, 220.2], [53.0, 304.5], [52.0, 659.5], [54.0, 309.0], [55.0, 412.0], [57.0, 324.5], [56.0, 377.6666666666667], [59.0, 379.8333333333333], [60.0, 343.0], [61.0, 549.5], [62.0, 388.0], [64.0, 286.5], [67.0, 524.0], [66.0, 563.0], [65.0, 573.3333333333334], [71.0, 431.25], [70.0, 398.6], [68.0, 564.0], [72.0, 366.3333333333333], [73.0, 454.0], [74.0, 449.0], [75.0, 394.3333333333333], [78.0, 387.33333333333337], [79.0, 405.2857142857143], [77.0, 516.5], [80.0, 391.9], [81.0, 406.0], [83.0, 436.0], [82.0, 492.0], [86.0, 395.6666666666667], [85.0, 418.6666666666667], [84.0, 415.5], [1.0, 866.0]], "isOverall": false, "label": "ProductService-Get", "isController": false}, {"data": [[55.92999999999998, 457.7200000000001]], "isOverall": false, "label": "ProductService-Get-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 86.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1100.0, "minX": 1.7596914E12, "maxY": 2073.3333333333335, "series": [{"data": [[1.7596914E12, 2073.3333333333335]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7596914E12, 1100.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7596914E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 457.7200000000001, "minX": 1.7596914E12, "maxY": 457.7200000000001, "series": [{"data": [[1.7596914E12, 457.7200000000001]], "isOverall": false, "label": "ProductService-Get", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7596914E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 451.9699999999999, "minX": 1.7596914E12, "maxY": 451.9699999999999, "series": [{"data": [[1.7596914E12, 451.9699999999999]], "isOverall": false, "label": "ProductService-Get", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7596914E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 5.050000000000001, "minX": 1.7596914E12, "maxY": 5.050000000000001, "series": [{"data": [[1.7596914E12, 5.050000000000001]], "isOverall": false, "label": "ProductService-Get", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7596914E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 95.0, "minX": 1.7596914E12, "maxY": 1057.0, "series": [{"data": [[1.7596914E12, 1057.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7596914E12, 826.2]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7596914E12, 947.5600000000013]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7596914E12, 858.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7596914E12, 95.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7596914E12, 400.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7596914E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 275.0, "minX": 92.0, "maxY": 629.0, "series": [{"data": [[92.0, 275.0], [108.0, 564.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[92.0, 307.0], [108.0, 629.0]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 108.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 265.0, "minX": 92.0, "maxY": 628.5, "series": [{"data": [[92.0, 265.0], [108.0, 562.0]], "isOverall": false, "label": "Successes", "isController": false}, {"data": [[92.0, 307.0], [108.0, 628.5]], "isOverall": false, "label": "Failures", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 108.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.7596914E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.7596914E12, 3.3333333333333335]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7596914E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 3.3333333333333335, "minX": 1.7596914E12, "maxY": 3.3333333333333335, "series": [{"data": [[1.7596914E12, 3.3333333333333335]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7596914E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 0.4166666666666667, "minX": 1.7596914E12, "maxY": 2.9166666666666665, "series": [{"data": [[1.7596914E12, 2.9166666666666665]], "isOverall": false, "label": "ProductService-Get-success", "isController": false}, {"data": [[1.7596914E12, 0.4166666666666667]], "isOverall": false, "label": "ProductService-Get-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7596914E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 0.4166666666666667, "minX": 1.7596914E12, "maxY": 2.9166666666666665, "series": [{"data": [[1.7596914E12, 2.9166666666666665]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [[1.7596914E12, 0.4166666666666667]], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7596914E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 19800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

