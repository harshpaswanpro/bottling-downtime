import { play, num } from './case.js'
import { plant } from './scene.js'
const C = [['Machine failure', 236, 10], ['Inventory shortage', 205, 8], ['Machine adjustment', 197, 8], ['Batch change', 160, 5], ['Batch coding error', 115, 5], ['Other', 67, 5], ['Product spill', 57, 3], ['Calibration error', 34, 2], ['Labeling error', 22, 1], ['Label switch', 20, 2], ['Conveyor belt jam', 17, 1]], ALL = 1130, RUN = 2050, best = 236 + 205 + 197, avail = cut => 100 * RUN / (RUN + ALL - cut / 2)
const mix = [6, 3, 0, 9, 4, 1, 7, 10, 2, 8, 5].map(i => C[i])
play({
  repo: 'bottling-downtime', world: plant, look: { exposure: .92, bloom: .16, threshold: 1.5, vignette: .4 }, env: .5, bakeAt: [0, 2, 2], first: { run: 1, hot: [] }, replay: 'Choose three stops',
  views: { intro: t => t ? [[-.4, 2.4, 6.2], [-1.0, .5, 0], 56] : [[-.6, 2.35, 5.6], [-2.1, 1.75, 0], 50], play: t => t ? [[-.2, 2.5, 6.8], [-.2, .2, 0], 60] : [[.2, 2.5, 6.4], [.1, 1.35, 0], 50], story: t => t ? [[0, 2.4, 6.4], [0, .1, 0], 58] : [[-.2, 2.2, 5.6], [1.6, 1.6, 0], 50] },
  game(api) {
    const pick = new Set(), e = api.html(mix.map((c, i) => `<button class="chip" id="k${i}" aria-pressed="false">${c[0]}<small>${c[2]} ${c[2] === 1 ? 'batch' : 'batches'}</small></button>`).join(''))
    const draw = () => { mix.forEach((c, i) => e.querySelector('#k' + i).setAttribute('aria-pressed', pick.has(c))); api.set({ hot: [...pick].map(c => c[0]), run: pick.size ? .25 : 1 }); api.say(`Choose three causes (${pick.size} of 3)`, 'You have one week and one engineer. She can cut three causes of lost time by half. You know how many batches each one hit, but not how long it took.'); api.acts([['Send her', go, 'go', pick.size !== 3]], false) }
    mix.forEach((c, i) => e.querySelector('#k' + i).onclick = () => { pick.has(c) ? pick.delete(c) : pick.size < 3 && pick.add(c); draw() })
    const go = () => { const m = [...pick].reduce((a, c) => a + c[1], 0); api.html(C.map(c => `<div class="bar ${pick.has(c) ? 'mine' : ''}"><span>${c[0]}</span><i><u style="width:${c[1] / 2.36}%"></u></i><b>${c[1]}</b></div>`).join('')); api.set({ run: 1.6, hot: [] }); api.snd[m === best ? 'good' : 'tone'](m > 0 ? [440, 550] : []); api.say(m === best ? 'The best three' : `${m} of ${best} minutes`, `Your three causes took ${m} of the 1,130 lost minutes. Cutting them by half lifts running time from 64.5% to ${avail(m).toFixed(1)}%. The best three give ${avail(best).toFixed(1)}%.`); api.acts([['See the answer', api.story, 'go'], ['Choose again', api.again]]) }
    draw()
  },
  steps: [
    ['64.5%', 'of the time, the line did its job', 'The 31 batches should take 2,050 minutes. They took 3,180. The other 1,130 minutes went into stops.', { run: 1, hot: [] }],
    ['3 of 11', 'causes took 56% of the lost time', 'Machine failure 236 minutes, missing material 205, adjusting machines 197. If each fell by half, the line would run 71.7% of the time.', { run: 0, hot: ['Machine failure', 'Inventory shortage', 'Machine adjustment'] }],
    ['32 min', 'for one batch change', 'It hit only 5 batches, so nobody would call it the main problem. But each time it took longer than any other cause. Count minutes, not stops.', { run: 0, hot: ['Batch change'] }],
    ['33% to 39%', 'of the time lost, whoever ran the line', 'The file marks half of the lost minutes as operator error. But all four operators lose about the same share. When everyone makes the same mistake, look at the job and not at the person.', { run: .5, hot: ['Batch coding error', 'Batch change'] }],
    ['31', 'batches are not many', 'Five days of one line. This is enough to choose what to look at first, and not enough to promise a result. I would time every stop for a month before buying anything.', { run: 1, hot: [] }]]
})
