import { expect } from 'chai';
import { describe, it } from 'mocha';

import { corsHeaders } from '@/utils/cors-whitelist';

function reqWithOrigin(origin) {
    return {
        headers: {
            get: (name) => (name === 'Origin' ? origin : null),
        },
    };
}

describe('cors whitelist', function () {
    it('echoes the self-hosted front-end origin', function () {
        expect(
            corsHeaders(reqWithOrigin('https://sub.lune.asso.eu.org')),
        ).to.deep.equal({
            'Access-Control-Allow-Origin': 'https://sub.lune.asso.eu.org',
            Vary: 'Origin',
        });
    });

    it('echoes upstream default origins', function () {
        for (const origin of [
            'https://sub-store.vercel.app',
            'http://substore.stash',
            'https://substore.stash',
            'https://sub.xream.eu.org',
        ]) {
            expect(
                corsHeaders(reqWithOrigin(origin))[
                    'Access-Control-Allow-Origin'
                ],
            ).to.equal(origin);
        }
    });

    it('does not allow unknown origins', function () {
        const headers = corsHeaders(reqWithOrigin('https://example.com'));
        expect(headers).to.not.have.property('Access-Control-Allow-Origin');
        expect(headers.Vary).to.equal('Origin');
    });

    it('does not allow requests without an Origin header', function () {
        const headers = corsHeaders(reqWithOrigin(null));
        expect(headers).to.not.have.property('Access-Control-Allow-Origin');
    });
});
