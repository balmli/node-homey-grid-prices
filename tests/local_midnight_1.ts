import {expect} from 'chai';
import moment from 'moment-timezone';

import {secondsToNextLocalMidnight} from '../lib/GridPriceFetcher';

describe('secondsToNextLocalMidnight', function () {
    it('uses the given timezone, not UTC', function () {
        const now = moment.utc('2026-12-31T22:30:00Z'); // 23:30 in Oslo
        expect(secondsToNextLocalMidnight('Europe/Oslo', now)).to.equal(30 * 60);
    });
    it('after local midnight, but before UTC midnight', function () {
        const now = moment.utc('2026-12-31T23:30:00Z'); // 00:30 on 1 January in Oslo
        expect(secondsToNextLocalMidnight('Europe/Oslo', now)).to.equal(23.5 * 3600);
    });
    it('DST start gives a 23 hour day', function () {
        const now = moment.tz('2027-03-28 00:00', 'Europe/Oslo');
        expect(secondsToNextLocalMidnight('Europe/Oslo', now)).to.equal(23 * 3600);
    });
});
