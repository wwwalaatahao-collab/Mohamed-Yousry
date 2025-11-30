/*! For license information please see api.js.LICENSE.txt */
( () => {
    "use strict";
    var e, t, n, o, r = {
        1997: (e, t, n) => {
            function o() {
                const e = {};
                return {
                    on: function(t, n) {
                        return e[t] ? e[t].push(n) : e[t] = [n],
                        () => {
                            const o = e[t].indexOf(n);
                            o > -1 && e[t].splice(o, 1)
                        }
                    },
                    emit: function(t, ...n) {
                        const o = e[t]
                          , r = e["*"];
                        o && [...o].forEach((e => e(...n))),
                        r && [...r].forEach((e => e(t, ...n)))
                    }
                }
            }
            n.d(t, {
                A: () => o
            })
        }
        ,
        3492: (e, t, n) => {
            n.d(t, {
                Mj: () => a,
                pH: () => r,
                zH: () => s
            }),
            n(6813);
            const o = {
                videoRobustness: "HW_SECURE_ALL",
                audioRobustness: "SW_SECURE_CRYPTO"
            }
              , r = {
                videoRobustness: "SW_SECURE_CRYPTO",
                audioRobustness: "SW_SECURE_CRYPTO"
            }
              , a = "com.widevine.alpha"
              , i = e => ({
                initDataTypes: ["cenc"],
                audioCapabilities: [{
                    contentType: 'audio/mp4;codecs="mp4a.40.2"',
                    robustness: e.audioRobustness
                }],
                videoCapabilities: [{
                    contentType: 'video/mp4;codecs="avc1.42E01E"',
                    robustness: e.videoRobustness
                }]
            })
              , s = () => navigator.requestMediaKeySystemAccess(a, [i(o), i(r)])
        }
        ,
        4995: (e, t, n) => {
            n.d(t, {
                k: () => G
            });
            var o = {};
            n.r(o),
            n.d(o, {
                JsonPatchError: () => g,
