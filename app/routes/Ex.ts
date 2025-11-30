const KEY =process.env.NEXT_PUBLIC_EX_API;

export type putted={
    from:string,to:string
}

export const load =async({from,to}:putted)=>{
            if(!KEY)throw new Error('there is no key ');

            const res = await fetch(`https://v6.exchangerate-api.com/v6/${KEY}/latest/${from}`);

            const data = await res.json();

            const rate = data.conversion_rates[to];
            return rate;
}